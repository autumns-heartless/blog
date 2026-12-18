import assert from 'node:assert/strict'
import test from 'node:test'
import { JSDOM } from 'jsdom'
import { groupStages } from '../docs/.vitepress/theme/components/progress-stages.mjs'

function section(id, status) {
  return `<h4>${id}　Example &amp; test</h4>
    <table class="steps"><tbody><tr class="major" data-detail="{}">
    <td><button>${id}</button></td><td>Example</td><td>${status}</td></tr></tbody></table>`
}

test('stage headings start closed, show the main status and open independently', () => {
  const { document } = new JSDOM(`<div class="progress"><h3 id="plan-1">Part</h3>
    ${section('01', 'Done')}${section('02', 'Pending')}</div>`).window
  const plan = document.querySelector('.progress')
  groupStages(plan)
  const [first, second] = plan.querySelectorAll('details')
  assert.equal(plan.querySelectorAll('details[open]').length, 0)
  assert.equal(first.querySelector('.stage-number').textContent, '01')
  assert.ok(first.querySelector('summary').textContent.includes('Example & test'))
  assert.equal(second.querySelector('.stage-status').textContent, 'Pending')
  first.querySelector('summary').click()
  assert.equal(first.open, true)
  assert.equal(second.open, false)
  second.querySelector('summary').click()
  first.querySelector('button').click()
  assert.equal(first.open, true)
  first.querySelector('summary').click()
  assert.equal(first.open, false)
  assert.equal(second.open, true)
})

test('subsections stay with their stage and row order and section links survive folding', () => {
  const { document } = new JSDOM(`<div class="progress">
    <nav><a href="#plan-9">Jump</a></nav><table class="legend"></table>
    <h3 id="plan-9">Part</h3>${section('23', 'Pending')}
    ${section('23.1', 'Done')}${section('23.14', 'Waiting')}
    <h3 id="plan-10">Part</h3>${section('24', 'Ongoing')}
    <h3 id="plan-todo">Todo</h3><table class="todo"></table><p>End</p></div>`).window
  const plan = document.querySelector('.progress')
  const rows = [...plan.querySelectorAll('tr[data-detail]')]
  groupStages(plan)
  assert.equal(plan.querySelectorAll('details').length, 2)
  assert.equal(plan.querySelector('details').querySelectorAll('table').length, 3)
  assert.equal(plan.querySelector('.stage-status').textContent, 'Pending')
  assert.equal(plan.querySelectorAll('details :is(h3, nav, .legend, .todo, p)').length, 0)
  assert.equal(plan.querySelector('#plan-9').nextElementSibling.tagName, 'DETAILS')
  assert.deepEqual([...plan.querySelectorAll('tr[data-detail]')], rows)
})
