/* Credits for product photos taken from Wikimedia Commons.
   Shown under the photo in the gallery. Licences: CC0 / public domain need no
   credit but get one anyway; CC BY and CC BY-SA require it. */

export const PHOTO_CREDITS = {
  "beams-01.jpg": { author: "W.carter", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:I-beam_raw_material_at_WP_Welding_3.jpg" },
  "beams-02.jpg": { author: "W.carter", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:I-beam_raw_material_at_WP_Welding_4.jpg" },
  "angles-flats-01.jpg": { author: "Petty Officer 2nd Class Stefanie Broughton, U.S. Navy", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Defense.gov_News_Photo_070112-N-5621B-011.jpg" },
  "solid-bars-01.jpg": { author: "Frank Vincentz", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Baiersbronn_Friedrichstal_-_Wilhelm-Heusel-Stra%C3%9Fe_-_SHW_10_ies.jpg" },
  "purlins-frames-01.jpg": { author: "Rfehr613", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Purlins.JPG" },
  "corrugated-01.jpg": { author: "Nordbleche", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Nordblech18_Trapezblech_18-137.jpg" },
  "steel-structures-01.jpg": { author: "PEO ACWA", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Blue_Grass_Chemical_Agent-Destriction_Pilot_Plant_Supercritical_Water_Oxidation_Process_Building_(8498540114).jpg" },
  "steel-structures-02.jpg": { author: "PEO ACWA", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Blue_Grass_Chemical_Agent-Destruction_Pilot_Plant_Munitions_Demilitarization_Building_(8230370526).jpg" },
  "emergency-stairs-01.jpg": { author: "Unknown author", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Fire-excape.jpg" },
  "emergency-stairs-02.jpg": { author: "www.Pixel.la Free Stock Photos", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Building-fire-escape-fire-ladder_(24029990520).jpg" },
};

/** Credit for a photo URL, or undefined for the company's own photos. */
export const creditFor = (src) => PHOTO_CREDITS[src.split("/").pop()];
