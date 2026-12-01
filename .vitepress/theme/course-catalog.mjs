export function courseHref(link) {
  return link.endsWith('/') || link.endsWith('.html') ? link : `${link}.html`
}

export function filterCourses(courses, category, query) {
  const term = query.trim().toLocaleLowerCase()
  return courses.filter(course =>
    (category === 'all' || course.category === category) &&
    [course.code, course.title, course.desc, ...course.chips].join(' ').toLocaleLowerCase().includes(term)
  )
}
