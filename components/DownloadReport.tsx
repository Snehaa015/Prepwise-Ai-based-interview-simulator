"use client";

import { useState } from "react";
import { Download, Loader2, FileCheck } from "lucide-react";
import jsPDF from "jspdf";
import dayjs from "dayjs";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

interface DownloadReportProps {
  interview: Interview;
  feedback: Feedback;
}

const DownloadReport = ({ interview, feedback }: DownloadReportProps) => {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      const doc = new jsPDF();
      const margin = 20;
      let y = 20;

      // Header
      doc.setFontSize(24);
      doc.setTextColor(111, 44, 246); // Primary-200 approximate color
      doc.text("PrepWise Interview Report", margin, y);
      
      y += 15;
      doc.setFontSize(12);
      doc.setTextColor(100);
      doc.text(`Generated on: ${dayjs().format("MMM D, YYYY h:mm A")}`, margin, y);

      // Section Divider
      y += 5;
      doc.setDrawColor(220);
      doc.line(margin, y, 190, y);
      y += 15;

      // Interview Details
      doc.setFontSize(16);
      doc.setTextColor(0);
      doc.text("Interview Details", margin, y);
      
      y += 10;
      doc.setFontSize(11);
      doc.setTextColor(50);
      doc.text(`Role: ${interview.role}`, margin, y);
      y += 7;
      doc.text(`Level: ${interview.level}`, margin, y);
      y += 7;
      doc.text(`Tech Stack: ${interview.techstack.join(", ")}`, margin, y);
      
      y += 15;

      // Performance Summary
      doc.setFontSize(16);
      doc.setTextColor(0);
      doc.text("Performance Summary", margin, y);
      
      y += 10;
      doc.setFontSize(11);
      doc.text(`Overall Score: ${feedback.totalScore}/100`, margin, y);
      
      y += 15;

      // Category Breakdown
      doc.setFontSize(14);
      doc.text("Category Breakdown", margin, y);
      y += 10;
      
      feedback.categoryScores.forEach((cat) => {
        if (y > 270) {
          doc.addPage();
          y = 20;
        }
        doc.setFontSize(11);
        doc.setTextColor(0);
        doc.text(`${cat.name}: ${cat.score}/100`, margin, y);
        y += 6;
        doc.setFontSize(9);
        doc.setTextColor(100);
        const splitComment = doc.splitTextToSize(cat.comment, 170);
        doc.text(splitComment, margin, y);
        y += (splitComment.length * 5) + 5;
      });

      // Strengths & Areas
      if (y > 250) {
        doc.addPage();
        y = 20;
      } else {
        y += 10;
      }

      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Strengths", margin, y);
      y += 7;
      feedback.strengths.forEach((str) => {
        doc.setFontSize(10);
        doc.setTextColor(50);
        doc.text(`• ${str}`, margin + 5, y);
        y += 6;
      });

      y += 10;
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Areas for Improvement", margin, y);
      y += 7;
      feedback.areasForImprovement.forEach((area) => {
        doc.setFontSize(10);
        doc.setTextColor(50);
        doc.text(`• ${area}`, margin + 5, y);
        y += 6;
      });

      // Final Assessment
      y += 10;
      if (y > 250) {
        doc.addPage();
        y = 20;
      }
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Final Assessment", margin, y);
      y += 7;
      doc.setFontSize(10);
      doc.setTextColor(50);
      const splitAssessment = doc.splitTextToSize(feedback.finalAssessment, 170);
      doc.text(splitAssessment, margin, y);

      // Save PDF
      doc.save(`PrepWise_Report_${interview.role.replace(/\s+/g, "_")}.pdf`);
    } catch (error) {
      console.error("PDF Generation failed:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      onClick={generatePDF}
      disabled={isGenerating}
      className={cn(
        "group relative h-14 w-full max-w-xs rounded-2xl bg-white dark:bg-dark-200/50 border border-border dark:border-white/5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg dark:shadow-2xl overflow-hidden",
        isGenerating && "opacity-50"
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-200/5 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />
      
      <div className="flex items-center justify-center gap-3 relative z-10 px-6">
        {isGenerating ? (
          <>
            <Loader2 className="size-5 animate-spin text-primary-600 dark:text-primary-200" />
            <span className="text-sm font-black uppercase tracking-widest text-primary-600 dark:text-primary-200">Processing...</span>
          </>
        ) : (
          <>
            <Download className="size-5 text-primary-600 dark:text-primary-200 transition-transform group-hover:-translate-y-1 group-hover:scale-110" />
            <span className="text-sm font-black uppercase tracking-widest text-foreground/40 dark:text-light-400 group-hover:text-primary-600 dark:group-hover:text-primary-200 transition-colors">Download Report</span>
          </>
        )}
      </div>
    </Button>
  );
};

export default DownloadReport;
