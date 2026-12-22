"""Generate the public NZP marketing guides from the same content used online."""
import json, subprocess, io, html
from pathlib import Path
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
root=Path(__file__).resolve().parents[1]
raw=subprocess.check_output(['node','--input-type=module','-e',"import {resourceGuides} from './src/resource-guides.js';process.stdout.write(JSON.stringify(resourceGuides))"],cwd=root,text=True)
guides=json.loads(raw)
font=Path('/usr/share/fonts/truetype/dejavu')
pdfmetrics.registerFont(TTFont('NZP',str(font/'DejaVuSans.ttf')))
pdfmetrics.registerFont(TTFont('NZP-Bold',str(font/'DejaVuSans-Bold.ttf')))
navy=HexColor('#073d58');cyan=HexColor('#078a9e');muted=HexColor('#4e6570')
styles={
 'title':ParagraphStyle('title',fontName='NZP-Bold',fontSize=24,leading=30,textColor=navy,spaceAfter=15),
 'intro':ParagraphStyle('intro',fontName='NZP',fontSize=11,leading=17,textColor=muted,spaceAfter=24),
 'h':ParagraphStyle('h',fontName='NZP-Bold',fontSize=12,leading=17,textColor=navy,spaceAfter=8),
 'body':ParagraphStyle('body',fontName='NZP',fontSize=9.5,leading=15,textColor=muted,spaceAfter=17),
 'cta':ParagraphStyle('cta',fontName='NZP-Bold',fontSize=11,leading=18,textColor=navy,spaceBefore=10),
 'link':ParagraphStyle('link',fontName='NZP',fontSize=9,leading=15,textColor=cyan,spaceAfter=8)
}
def clean(s):return html.escape(s.replace('—','-').replace('–','-').replace('\u2011','-'))
def page(canvas,doc):
 w,h=A4;canvas.saveState();canvas.setFillColor(navy);canvas.rect(0,h-78,w,78,fill=1,stroke=0)
 canvas.setFillColor(white);canvas.setFont('NZP-Bold',17);canvas.drawString(48,h-35,'Net Zero Platforms')
 canvas.setFont('NZP',8);canvas.drawString(48,h-55,'REIMAGINING WASTE. CREATING INDUSTRIAL VALUE.')
 canvas.setStrokeColor(cyan);canvas.setLineWidth(1);canvas.line(48,47,w-48,47)
 canvas.setFillColor(muted);canvas.setFont('NZP',7);canvas.drawString(48,31,'nzp.technology  |  December 2026');canvas.drawRightString(w-48,31,str(doc.page));canvas.restoreState()
for g in guides:
 target=root/'public/guides'/('nzp-'+g['id']+'.pdf')
 doc=SimpleDocTemplate(str(target),pagesize=A4,rightMargin=48,leftMargin=48,topMargin=105,bottomMargin=65,title=g['title'],author='Net Zero Platforms')
 flow=[Paragraph(clean(g['title']),styles['title']),Paragraph(clean(g['description']),styles['intro'])]
 for title,text in g['sections']:flow.append(KeepTogether([Paragraph(clean(title),styles['h']),Paragraph(clean(text),styles['body'])]))
 flow.extend([Paragraph('Start a conversation with NZP',styles['cta']),Paragraph('<link href="https://www.nzp.technology/contact" color="#078a9e">www.nzp.technology/contact</link>  |  <link href="mailto:info@netzeroplatforms.com" color="#078a9e">info@netzeroplatforms.com</link>',styles['link'])])
 doc.build(flow,onFirstPage=page,onLaterPages=page)
 print(target.name)
