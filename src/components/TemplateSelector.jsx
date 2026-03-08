import { Check } from "lucide-react";

const TemplateSelector=({ template, setTemplate }) =>{

  function selectTemplate(name) {
    setTemplate(name);
  }


  const baseCard = "border rounded-lg p-4 cursor-pointer transition shadow-sm";

  const activeCard = "border-red-400 bg-red-50";


  return (

    <div className="bg-white shadow-md rounded-lg p-5 border-l-4 border-red-400">

      <h2 className="text-lg font-bold text-red-500 mb-4">
        Choose Template
      </h2>


      <div className="grid md:grid-cols-2 gap-4">


        {/* Template 1 */}
        <div
          onClick={() => selectTemplate("template1")}
          className={`${baseCard} 
          ${template === "template1" ? activeCard : ""}`}
        >

          <div className="flex justify-between items-center">

            <h3 className="font-semibold">
              Classic Template
            </h3>

            {template === "template1" && (
              <Check className="text-red-500"/>
            )}

          </div>

          <p className="text-sm text-gray-500 mt-2">
            Clean traditional biodata layout
          </p>

        </div>


        {/* Template 2 */}
        <div
          onClick={() => selectTemplate("template2")}
          className={`${baseCard} 
          ${template === "template2" ? activeCard : ""}`}
        >

          <div className="flex justify-between items-center">

            <h3 className="font-semibold">
              Modern Template
            </h3>

            {template === "template2" && (
              <Check className="text-red-500"/>
            )}

          </div>

          <p className="text-sm text-gray-500 mt-2">
            Minimal modern biodata style
          </p>

        </div>


      </div>

    </div>

  );

}

export default TemplateSelector;
