import { buffer } from 'node:stream/consumers'
import PDFDocument from 'pdfkit'
import type { Profile } from '@portfolio/contracts'
import { formatPeriod } from '../src/profile.ts'

export async function renderResume(profile: Profile) {
  const doc = new PDFDocument({
    size: 'A4', margin: 72,
    info: { Title: `Currículo · ${profile.name}`, Author: profile.name },
    lang: 'pt-BR',
  })
  const { contact, resume } = profile
  const left = doc.page.margins.left
  const width = doc.page.width - left - doc.page.margins.right
  const regular = () => doc.font('Helvetica').fontSize(11).fillColor('black')
  const bold = () => doc.font('Helvetica-Bold').fontSize(11).fillColor('black')
  const space = (points: number) => { doc.y += points }
  function ensureSpace(points: number) {
    if (doc.y + points > doc.page.height - doc.page.margins.bottom) doc.addPage()
  }
  function heading(label: string) {
    ensureSpace(55)
    doc.font('Helvetica').fontSize(16).fillColor('black').text(label)
    space(7)
    regular()
  }
  function link(label: string, url: string) {
    doc.fillColor('#1154cc').text(label, { link: url, underline: true })
    regular()
  }

  doc.lineGap(1.8)
  space(20)
  doc.fontSize(20).text(profile.name.toLocaleUpperCase('pt-BR'))
  space(5)
  bold().text(resume.headline)
  space(14)
  regular().text(contact.location)
  doc.text(contact.phone + ' | ', { continued: true })
  link(contact.email, 'mailto:' + contact.email)
  doc.text('LinkedIn: ', { continued: true })
  link(contact.linkedin, contact.linkedin)
  doc.text('GitHub: ', { continued: true })
  link(contact.github, contact.github)

  space(18)
  heading('RESUMO PROFISSIONAL')
  for (const paragraph of resume.summary) {
    doc.text(paragraph)
    space(14)
  }
  space(4)
  heading('COMPETÊNCIAS TÉCNICAS')
  for (const skill of resume.skills) {
    bold().text(skill.label + ': ', { continued: true })
    regular().text(skill.items.join(', '))
  }

  doc.addPage()
  heading('EXPERIÊNCIA PROFISSIONAL')
  for (const job of profile.experience) {
    // Keep the company, its first role and the first activity together.
    ensureSpace(105)
    space(9)
    const label = [job.company.toLocaleUpperCase('pt-BR'), job.assignment].filter(Boolean).join(' — ')
    doc.font('Helvetica').fontSize(14).fillColor('#424242').text(label)
    for (const role of job.roles) {
      ensureSpace(75)
      space(13)
      doc.fontSize(12).fillColor('#666666').text(role.title + ' | ' + formatPeriod(role))
      space(4)
      regular()
      for (const detail of role.details) {
        const options = { width: width - 36 }
        ensureSpace(doc.heightOfString(detail, options))
        const top = doc.y
        doc.text('-', left + 18, top, { lineBreak: false })
        doc.text(detail, left + 36, top, options)
        doc.x = left
      }
    }
    space(12)
  }
  space(6)
  heading('FORMAÇÃO ACADÊMICA/EDUCAÇÃO')
  for (const course of profile.education) {
    ensureSpace(40)
    space(5)
    doc.font('Helvetica').fontSize(14).fillColor('#424242').text(course.degree)
    space(3)
    regular().text([course.institution, formatPeriod(course)].filter(Boolean).join(' | '))
    space(14)
  }
  heading('IDIOMAS')
  for (const language of resume.languages) {
    bold().text(language.name + ': ', { continued: true })
    regular().text(language.level)
  }
  doc.end()
  return buffer(doc)
}
