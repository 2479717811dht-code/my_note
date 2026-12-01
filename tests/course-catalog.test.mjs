import test from 'node:test'
import assert from 'node:assert/strict'
import { courseHref, filterCourses } from '../.vitepress/theme/course-catalog.mjs'

test('preserves directory routes and adds html only to document routes', () => {
  assert.equal(courseHref('/Lab/'), '/Lab/')
  assert.equal(courseHref('/Theory/Computer_Organization'), '/Theory/Computer_Organization.html')
  assert.equal(courseHref('/Guide/semester.html'), '/Guide/semester.html')
})

test('combines category and case-insensitive Chinese/English search', () => {
  const courses = [
    { category: 'core', code: 'ADS', title: '高级数据结构', desc: '近似算法', chips: ['动态规划'] },
    { category: 'math', code: 'PMS', title: '概率统计', desc: '参数估计', chips: [] }
  ]
  assert.equal(filterCourses(courses, 'all', ' ads ').length, 1)
  assert.equal(filterCourses(courses, 'core', '动态规划').length, 1)
  assert.equal(filterCourses(courses, 'math', 'ADS').length, 0)
  assert.equal(filterCourses(courses, 'all', '不存在').length, 0)
  assert.equal(filterCourses(courses, 'all', '').length, 2)
})
