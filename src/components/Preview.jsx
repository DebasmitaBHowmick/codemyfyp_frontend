import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { motion } from "framer-motion";
import TemplateOne from "../Layout/TemplateOne";
import TemplateTwo from "../Layout/TemplateTwo";
import { useRef } from "react";
import useTitle from "../hooks/useTitle";

function Preview({ data, template }) {

const previewRef = useRef();

useTitle("Preview");

if(!data) return null;

const downloadPDF = async () => {

    const element = previewRef.current;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = 210;
    const pdfHeight =
      (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage( imgData,"PNG",0, 0, pdfWidth,pdfHeight );

    pdf.save("biodata.pdf");
  };
  return (

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white shadow-lg rounded-xl p-6">

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-xl font-bold text-red-500">
          Biodata Preview
        </h2>

        <button
          onClick={downloadPDF}
          className="bg-red-500 hover:bg-red-600
          text-white px-4 py-2 rounded transition"
        >
          Download PDF
        </button>

      </div>


      {/* Capture area */}
      <div ref={previewRef} className="bg-white p-6 rounded">

        {template === "template1" && (
          <TemplateOne data={data} />
        )}

        {template === "template2" && (
          <TemplateTwo data={data} />
        )}

      </div>
    </motion.div>

  );
}

export default Preview;


