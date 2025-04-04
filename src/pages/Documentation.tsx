
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Home, FileText, Book, Download } from "lucide-react";
import { getTechnicalDocumentation } from '@/utils/documentation';
import { getUserManual } from '@/utils/userManual';
import jsPDF from 'jspdf';
import { saveAs } from 'file-saver';
import { Document, Packer, Paragraph, TextRun, HeadingLevel } from 'docx';

const Documentation = () => {
  const [activeTab, setActiveTab] = useState('manuel');
  
  const techDoc = getTechnicalDocumentation();
  const userManual = getUserManual();

  const generateMarkdownContent = (type: 'technique' | 'manuel') => {
    return type === 'technique' 
      ? techDoc.sections.map(section => `## ${section.title}\n\n${section.content}`).join('\n\n')
      : userManual.sections.map(section => `## ${section.title}\n\n${section.content}`).join('\n\n');
  };

  const downloadMarkdown = (type: 'technique' | 'manuel') => {
    const content = generateMarkdownContent(type);
    const blob = new Blob([content], { type: 'text/markdown' });
    saveAs(blob, `NetVision_${type === 'technique' ? 'DocumentationTechnique' : 'ManuelUtilisateur'}.md`);
  };

  const downloadPDF = (type: 'technique' | 'manuel') => {
    const doc = new jsPDF();
    const sections = type === 'technique' ? techDoc.sections : userManual.sections;
    const title = type === 'technique' ? techDoc.title : userManual.title;
    
    // Add title
    doc.setFontSize(16);
    doc.text(title, 20, 20);
    
    let yPosition = 30;
    
    // Add content
    doc.setFontSize(12);
    sections.forEach(section => {
      // Add section title
      doc.setFontSize(14);
      doc.text(section.title, 20, yPosition);
      yPosition += 10;
      
      // Add section content
      doc.setFontSize(10);
      const contentLines = doc.splitTextToSize(
        section.content.replace(/\n/g, ' ').replace(/##/g, '').replace(/###/g, ''), 
        170
      );
      
      // Check if new page is needed
      if (yPosition + contentLines.length * 5 > 280) {
        doc.addPage();
        yPosition = 20;
      }
      
      doc.text(contentLines, 20, yPosition);
      yPosition += contentLines.length * 5 + 15;
      
      // Add new page for next section if needed
      if (yPosition > 280) {
        doc.addPage();
        yPosition = 20;
      }
    });
    
    doc.save(`NetVision_${type === 'technique' ? 'DocumentationTechnique' : 'ManuelUtilisateur'}.pdf`);
  };

  const downloadWord = (type: 'technique' | 'manuel') => {
    const sections = type === 'technique' ? techDoc.sections : userManual.sections;
    const title = type === 'technique' ? techDoc.title : userManual.title;
    
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: [
            new Paragraph({
              heading: HeadingLevel.TITLE,
              children: [new TextRun(title)]
            }),
            ...sections.flatMap(section => [
              new Paragraph({
                heading: HeadingLevel.HEADING_2,
                children: [new TextRun(section.title)],
                spacing: { before: 400 }
              }),
              ...section.content
                .replace(/##/g, '')
                .replace(/###/g, '')
                .split('\n')
                .filter(paragraph => paragraph.trim() !== '')
                .map(paragraph => 
                  new Paragraph({
                    children: [new TextRun(paragraph)],
                    spacing: { before: 200 }
                  })
                )
            ])
          ]
        }
      ]
    });
    
    Packer.toBlob(doc).then(blob => {
      saveAs(blob, `NetVision_${type === 'technique' ? 'DocumentationTechnique' : 'ManuelUtilisateur'}.docx`);
    });
  };

  const downloadDocument = (type: 'technique' | 'manuel', format: 'markdown' | 'pdf' | 'word') => {
    switch (format) {
      case 'markdown':
        downloadMarkdown(type);
        break;
      case 'pdf':
        downloadPDF(type);
        break;
      case 'word':
        downloadWord(type);
        break;
      default:
        downloadMarkdown(type);
    }
  };

  const renderMarkdown = (content: string) => {
    return (
      <div 
        className="prose prose-blue max-w-none dark:prose-invert"
        dangerouslySetInnerHTML={{ __html: 
          content.replace(/\n/g, '<br>')
                .replace(/^## (.*$)/gm, '<h2 class="text-xl font-semibold mt-6 mb-3">$1</h2>')
                .replace(/^### (.*$)/gm, '<h3 class="text-lg font-medium mt-4 mb-2">$1</h3>')
                .replace(/^#### (.*$)/gm, '<h4 class="text-base font-medium mt-3 mb-1">$1</h4>')
                .replace(/^- (.*$)/gm, '<li class="ml-4">• $1</li>')
                .replace(/`{3}(.*?)`{3}/gs, '<pre class="bg-gray-100 dark:bg-gray-800 p-3 rounded my-2 overflow-x-auto text-sm font-mono">$1</pre>')
                .replace(/`([^`]+)`/g, '<code class="bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-sm font-mono">$1</code>')
        }}
      />
    );
  };

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in-down">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold">Documentation NetVision</h1>
          <div className="flex gap-3">
            <Link to="/">
              <Button variant="outline" className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Tableau de Bord
              </Button>
            </Link>
          </div>
        </div>
        
        <Tabs defaultValue="manuel" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="mb-6 w-full justify-start">
            <TabsTrigger value="manuel" className="flex gap-2 items-center">
              <Book className="h-4 w-4" />
              Manuel Utilisateur
            </TabsTrigger>
            <TabsTrigger value="technique" className="flex gap-2 items-center">
              <FileText className="h-4 w-4" />
              Documentation Technique
            </TabsTrigger>
          </TabsList>
          
          <div className="glass-card p-6">
            <TabsContent value="manuel" className="space-y-8">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold mb-6">{userManual.title}</h1>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => downloadDocument('manuel', 'markdown')}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Markdown
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => downloadDocument('manuel', 'pdf')}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    PDF
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => downloadDocument('manuel', 'word')}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Word
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1 space-y-2">
                  <div className="font-medium text-lg mb-4">Table des matières</div>
                  <nav className="space-y-1">
                    {userManual.sections.map((section, index) => (
                      <a 
                        key={index}
                        href={`#manuel-section-${index}`}
                        className="block py-1 px-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        {section.title}
                      </a>
                    ))}
                  </nav>
                </div>
                
                <div className="md:col-span-3">
                  {userManual.sections.map((section, index) => (
                    <div key={index} id={`manuel-section-${index}`} className="mb-10">
                      {renderMarkdown(section.content)}
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="technique" className="space-y-8">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold mb-6">{techDoc.title}</h1>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => downloadDocument('technique', 'markdown')}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Markdown
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => downloadDocument('technique', 'pdf')}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    PDF
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => downloadDocument('technique', 'word')}
                    className="flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    Word
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1 space-y-2">
                  <div className="font-medium text-lg mb-4">Table des matières</div>
                  <nav className="space-y-1">
                    {techDoc.sections.map((section, index) => (
                      <a 
                        key={index}
                        href={`#tech-section-${index}`}
                        className="block py-1 px-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                      >
                        {section.title}
                      </a>
                    ))}
                  </nav>
                </div>
                
                <div className="md:col-span-3">
                  {techDoc.sections.map((section, index) => (
                    <div key={index} id={`tech-section-${index}`} className="mb-10">
                      {renderMarkdown(section.content)}
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Documentation;
