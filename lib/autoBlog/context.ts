import { doctorsData, getDoctorBySlug } from '@/data/doctors'
import { getServiceBySlug, servicesData, type ProblemItem, type ServiceItem } from '@/data/servicesData'
import BlogPost from '@/models/Blog'

const STOP_WORDS = new Set([
  'about', 'after', 'also', 'and', 'are', 'article', 'blog', 'create', 'doctor', 'for',
  'from', 'have', 'include', 'into', 'make', 'need', 'please', 'saharanpur', 'that',
  'the', 'this', 'with', 'write', 'you',
])

function normalizeText(value: string) {
  return value
    .normalize('NFKC')
    .toLocaleLowerCase('en')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

function getSearchTerms(brief: string) {
  return [...new Set(
    normalizeText(brief)
      .split(/\s+/)
      .filter((term) => term.length >= 3 && !STOP_WORDS.has(term))
  )].slice(0, 24)
}

function scoreSignals(values: Array<string | undefined>, terms: string[]) {
  const words = new Set(values.filter(Boolean).flatMap((value) => normalizeText(value!).split(/\s+/)))
  return terms.reduce((score, term) => score + (words.has(term) ? 1 : 0), 0)
}

function getProblemSignals(problem: ProblemItem) {
  return [
    problem.title,
    problem.slug.replace(/-/g, ' '),
    problem.description,
    ...(problem.keywords || []),
    ...(problem.symptoms || []),
    ...(problem.content || []).flatMap((item) => [item.heading, item.body]),
    ...(problem.faqs || []).flatMap((faq) => [faq.question, faq.answer]),
  ]
}

function getServiceSignals(service: ServiceItem) {
  return [
    service.title,
    service.slug.replace(/-/g, ' '),
    service.subtitle,
    service.description,
    ...service.tags,
    ...(service.keywords || []),
    ...service.problems.flatMap(getProblemSignals),
  ]
}

export interface AutoBlogContext {
  instructionsContext: string
  allowedInternalLinks: string[]
}

export async function resolveAutoBlogContext(brief: string): Promise<AutoBlogContext> {
  const normalizedBrief = normalizeText(brief)
  const terms = getSearchTerms(brief)
  const matchedDoctors = doctorsData
    .filter((doctor) => {
      const fullName = normalizeText(doctor.name).replace(/^dr\s+/, '')
      return fullName.length > 0 && normalizedBrief.includes(fullName)
    })
    .sort((left, right) => right.name.length - left.name.length)
  const doctor = matchedDoctors.length
    ? getDoctorBySlug(matchedDoctors[0].slug)
    : undefined

  const service = doctor
    ? getServiceBySlug(doctor.departmentSlug) ||
      servicesData.find((candidate) => candidate.doctorSlug === doctor.slug)
    : servicesData
        .map((candidate) => ({ service: candidate, score: scoreSignals(getServiceSignals(candidate), terms) }))
        .sort((left, right) => right.score - left.score)
        .find((candidate) => candidate.score > 0)?.service

  const problem = service
    ? service.problems
        .map((candidate) => ({ problem: candidate, score: scoreSignals(getProblemSignals(candidate), terms) }))
        .sort((left, right) => right.score - left.score)
        .find((candidate) => candidate.score > 0)?.problem
    : undefined

  const links = new Set<string>()
  if (doctor) links.add(`/doctor/${doctor.slug}`)
  if (service) {
    links.add(`/services/${service.slug}`)
    if (problem) links.add(`/services/${service.slug}/${problem.slug}`)
  }

  const publishedPosts = await BlogPost.find({ isPublished: true })
    .sort({ publishedAt: -1, updatedAt: -1 })
    .limit(100)
    .select('title slug tags primaryKeyword secondaryKeywords')
    .lean()

  const relevantPosts = publishedPosts
    .map((post) => ({
      post,
      score: scoreSignals([
        String(post.title || ''),
        String(post.primaryKeyword || ''),
        ...(post.tags || []).map(String),
        ...(post.secondaryKeywords || []).map(String),
      ], terms),
    }))
    .filter((candidate) => candidate.score > 0)
    .sort((left, right) => right.score - left.score)
    .slice(0, 3)

  for (const { post } of relevantPosts) links.add(`/blog/${post.slug}`)

  const selectedDoctor = doctor
    ? {
        name: doctor.name,
        specialty: doctor.specialty,
        qualifications: doctor.Qualification || '',
        experience: doctor.Experience || '',
        department: doctor.departmentName,
        conditionsTreated: doctor.conditionsTreated || [],
        proceduresOffered: doctor.proceduresOffered || [],
        languagesSpoken: doctor.languagesSpoken || [],
        url: `/doctor/${doctor.slug}`,
      }
    : null
  const selectedService = service
    ? {
        name: service.title,
        subtitle: service.subtitle,
        description: service.description,
        tags: service.tags,
        url: `/services/${service.slug}`,
      }
    : null
  const selectedProblem = problem && service
    ? {
        name: problem.title,
        description: problem.description,
        keywords: problem.keywords || [],
        symptoms: problem.symptoms || [],
        information: problem.content || [],
        url: `/services/${service.slug}/${problem.slug}`,
      }
    : null

  return {
    instructionsContext: JSON.stringify({
      doctor: selectedDoctor,
      service: selectedService,
      condition: selectedProblem,
      verifiedInternalLinks: [...links],
    }),
    allowedInternalLinks: [...links],
  }
}
