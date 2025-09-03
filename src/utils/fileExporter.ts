import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import { formatSpecification } from "../data/exportFormats";
import { Specification } from "../types";

export class FileExporter {
  private static instance: FileExporter;

  private constructor() {}

  public static getInstance(): FileExporter {
    if (!FileExporter.instance) {
      FileExporter.instance = new FileExporter();
    }
    return FileExporter.instance;
  }

  public async exportToFile(
    specification: Specification,
    format: string,
    platform?: string
  ): Promise<void> {
    try {
      switch (format) {
        case "markdown":
          this.exportToMarkdown(specification, platform);
          break;
        case "pdf":
          await this.exportToPDF(specification, platform);
          break;
        case "text":
          this.exportToText(specification, platform);
          break;
        case "html":
          this.exportToHTML(specification, platform);
          break;
        default:
          this.exportToMarkdown(specification, platform);
      }
    } catch (error) {
      console.error("Erro ao exportar arquivo:", error);
      throw new Error("Falha ao exportar arquivo");
    }
  }

  public async exportSpecification(
    specification: Specification,
    format: string,
    extension: string
  ): Promise<string> {
    try {
      const content = formatSpecification(specification, format);
      return content;
    } catch (error) {
      console.error("Erro ao exportar especificação:", error);
      throw new Error("Falha ao exportar especificação");
    }
  }

  public async exportToPlatform(
    specification: Specification,
    platform: string
  ): Promise<string> {
    try {
      const content = formatSpecification(specification, "markdown", platform);
      return content;
    } catch (error) {
      console.error("Erro ao exportar para plataforma:", error);
      throw new Error("Falha ao exportar para plataforma");
    }
  }

  public copyToClipboard(
    specification: Specification,
    format: string,
    platform?: string
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        const content = formatSpecification(specification, format, platform);
        navigator.clipboard
          .writeText(content)
          .then(() => {
            resolve();
          })
          .catch(() => {
            // Fallback para navegadores mais antigos
            this.fallbackCopyToClipboard(content);
            resolve();
          });
      } catch (error) {
        reject(error);
      }
    });
  }

  private exportToMarkdown(
    specification: Specification,
    platform?: string
  ): void {
    const content = formatSpecification(specification, "markdown", platform);
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const filename = this.generateFilename(specification, ".md");
    saveAs(blob, filename);
  }

  private exportToText(specification: Specification, platform?: string): void {
    const content = formatSpecification(specification, "text", platform);
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const filename = this.generateFilename(specification, ".txt");
    saveAs(blob, filename);
  }

  private exportToHTML(specification: Specification, platform?: string): void {
    const content = formatSpecification(specification, "html", platform);
    const blob = new Blob([content], { type: "text/html;charset=utf-8" });
    const filename = this.generateFilename(specification, ".html");
    saveAs(blob, filename);
  }

  private async exportToPDF(
    specification: Specification,
    platform?: string
  ): Promise<void> {
    const content = formatSpecification(specification, "markdown", platform);

    // Criar PDF usando jsPDF
    const pdf = new jsPDF();

    // Configurar fonte e tamanho
    pdf.setFont("helvetica");
    pdf.setFontSize(12);

    // Adicionar título
    pdf.setFontSize(18);
    pdf.setFont("helvetica", "bold");
    pdf.text(specification.form.title, 20, 20);

    // Adicionar informações gerais
    pdf.setFontSize(12);
    pdf.setFont("helvetica", "normal");
    let yPosition = 35;

    pdf.setFont("helvetica", "bold");
    pdf.text("Informações Gerais:", 20, yPosition);
    yPosition += 8;

    pdf.setFont("helvetica", "normal");
    pdf.text(`Tipo: ${specification.form.type}`, 25, yPosition);
    yPosition += 6;
    pdf.text(`Prioridade: ${specification.form.priority}`, 25, yPosition);
    yPosition += 6;
    pdf.text(`Plataforma: ${specification.form.platform}`, 25, yPosition);
    yPosition += 6;
    pdf.text(`Área: ${specification.form.area}`, 25, yPosition);
    yPosition += 10;

    // Adicionar contexto
    pdf.setFont("helvetica", "bold");
    pdf.text("Contexto:", 20, yPosition);
    yPosition += 8;

    pdf.setFont("helvetica", "normal");
    const contextLines = this.splitTextToFit(specification.context, 170);
    contextLines.forEach((line) => {
      if (yPosition > 270) {
        pdf.addPage();
        yPosition = 20;
      }
      pdf.text(line, 25, yPosition);
      yPosition += 6;
    });
    yPosition += 5;

    // Adicionar critérios de aceite
    if (yPosition > 270) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setFont("helvetica", "bold");
    pdf.text("Critérios de Aceite:", 20, yPosition);
    yPosition += 8;

    pdf.setFont("helvetica", "normal");
    specification.acceptanceCriteria.forEach((criteria) => {
      if (yPosition > 270) {
        pdf.addPage();
        yPosition = 20;
      }
      const criteriaLines = this.splitTextToFit(`• ${criteria}`, 170);
      criteriaLines.forEach((line) => {
        pdf.text(line, 25, yPosition);
        yPosition += 6;
      });
    });
    yPosition += 5;

    // Adicionar riscos
    if (yPosition > 270) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setFont("helvetica", "bold");
    pdf.text("Riscos / Pontos de Atenção:", 20, yPosition);
    yPosition += 8;

    pdf.setFont("helvetica", "normal");
    specification.risks.forEach((risk) => {
      if (yPosition > 270) {
        pdf.addPage();
        yPosition = 20;
      }
      const riskLines = this.splitTextToFit(`• ${risk}`, 170);
      riskLines.forEach((line) => {
        pdf.text(line, 25, yPosition);
        yPosition += 6;
      });
    });
    yPosition += 5;

    // Adicionar testes
    if (yPosition > 270) {
      pdf.addPage();
      yPosition = 20;
    }

    pdf.setFont("helvetica", "bold");
    pdf.text("Testes de Validação:", 20, yPosition);
    yPosition += 8;

    pdf.setFont("helvetica", "normal");
    specification.tests.forEach((test) => {
      if (yPosition > 270) {
        pdf.addPage();
        yPosition = 20;
      }
      const testLines = this.splitTextToFit(`• ${test}`, 170);
      testLines.forEach((line) => {
        pdf.text(line, 25, yPosition);
        yPosition += 6;
      });
    });

    // Adicionar rodapé
    const lastPage = pdf.getNumberOfPages();
    pdf.setPage(lastPage);
    pdf.setFont("helvetica", "italic");
    pdf.setFontSize(10);
    pdf.text("Gerado automaticamente pelo SPECMP", 20, 280);

    // Salvar arquivo
    const filename = this.generateFilename(specification, ".pdf");
    pdf.save(filename);
  }

  private splitTextToFit(text: string, maxWidth: number): string[] {
    const words = text.split(" ");
    const lines: string[] = [];
    let currentLine = "";

    words.forEach((word) => {
      const testLine = currentLine + (currentLine ? " " : "") + word;
      if (testLine.length * 6 <= maxWidth) {
        // Aproximação de largura de caractere
        currentLine = testLine;
      } else {
        if (currentLine) {
          lines.push(currentLine);
        }
        currentLine = word;
      }
    });

    if (currentLine) {
      lines.push(currentLine);
    }

    return lines;
  }

  private generateFilename(
    specification: Specification,
    extension: string
  ): string {
    const title = specification.form.title
      .replace(/[^a-zA-Z0-9\s-]/g, "")
      .replace(/\s+/g, "_")
      .toLowerCase();

    const date = new Date().toISOString().split("T")[0];
    const type = specification.form.type.toLowerCase().replace(/\s+/g, "_");

    return `spec_${type}_${title}_${date}${extension}`;
  }

  private fallbackCopyToClipboard(text: string): void {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      document.execCommand("copy");
    } catch (err) {
      console.error("Fallback: Oops, unable to copy", err);
    }

    document.body.removeChild(textArea);
  }
}

export default FileExporter.getInstance();
