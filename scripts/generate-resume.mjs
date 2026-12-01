import { writeFileSync } from 'node:fs'
import {
  achievements,
  certifications,
  education,
  experience,
  projects,
  skills,
} from '../src/lib/portfolio.ts'
import { site } from '../src/lib/site.ts'

const commands = []
let position = 798

function pdfText(value) {
  return value
    .replace(/[–—]/g, '-')
    .replace(/[’‘]/g, "'")
    .replace(/[\\()]/g, '\\$&')
}

function line(
  value,
  size = 9.2,
  bold = false,
  color = '0.10 0.10 0.17',
  advance = 13,
) {
  commands.push(
    `${color} rg BT /${bold ? 'Bold' : 'Regular'} ${size} Tf 1 0 0 1 42 ${position} Tm (${pdfText(value)}) Tj ET`,
  )
  position -= advance
}

function paragraph(value) {
  const lines = []
  let current = ''
  for (const word of value.split(' ')) {
    if (current && current.length + word.length > 104) {
      lines.push(current)
      current = word
    } else {
      current += `${current ? ' ' : ''}${word}`
    }
  }
  if (current) lines.push(current)
  for (const text of lines) line(text)
}

function heading(value) {
  position -= 8
  line(value.toUpperCase(), 10, true, '0.30 0.17 0.52', 16)
}

line(site.name, 27, true, '0.13 0.09 0.24', 24)
line(site.role, 11, true, '0.30 0.17 0.52', 17)
line(`${site.location} | ${site.email} | ${site.phone}`)
line(site.linkedin)

heading('Profile')
paragraph(
  'Electronics and Communication Engineering graduate with internship and project experience in Java full-stack development. Built responsive interfaces, RESTful APIs, and database-driven applications using object-oriented programming.',
)

heading('Technical Skills')
for (const group of skills)
  paragraph(`${group.title}: ${group.items.join(', ')}`)

heading('Professional Experience')
for (const job of experience) {
  line(`${job.title} | ${job.company} | ${job.date}`, 9.2, true)
  paragraph(job.details.slice(0, 2).join(' '))
}

heading('Selected Projects')
for (const project of projects) {
  line(`${project.title} | ${project.date}`, 9.2, true)
  paragraph(project.summary)
}

heading('Education')
for (const item of education) {
  line(item.title, 9.2, true)
  paragraph(`${item.school} | ${item.date} | ${item.mark}`)
}

heading('Certifications')
for (const item of certifications) paragraph(`${item.title} | ${item.issuer}`)

heading('Leadership & Achievements')
for (const item of achievements) paragraph(`${item.title} | ${item.issuer}`)

if (position < 21) throw new Error('Résumé content does not fit on one page.')

const stream = `${commands.join('\n')}\n`
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /Regular 4 0 R /Bold 5 0 R >> >> /Contents 6 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`,
]
const offsets = ['0000000000 65535 f ']
let pdf = '%PDF-1.4\n'
for (const [index, object] of objects.entries()) {
  offsets.push(`${String(Buffer.byteLength(pdf)).padStart(10, '0')} 00000 n `)
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
}
const xref = Buffer.byteLength(pdf)
pdf += `xref\n0 ${offsets.length}\n${offsets.join('\n')}\ntrailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
writeFileSync(new URL('../public/maxi-milina-resume.pdf', import.meta.url), pdf)
