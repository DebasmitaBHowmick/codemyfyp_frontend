import { getBiodata } from "./api";

export default async function fetchData(setData, setTemplate) {
    try {
      const res = await getBiodata();
      if (Array.isArray(res) && res.length > 0) {
        setData(res[0]); // take first biodata
         setTemplate(res.template || "")
      }

    } catch (error) {
      console.log(error)
    }
  }
 