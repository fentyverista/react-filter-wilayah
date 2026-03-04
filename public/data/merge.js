import fs from "fs";

// 1. Baca file JSON
const provinces = JSON.parse(fs.readFileSync("provinces.json", "utf8"));
const city = JSON.parse(fs.readFileSync("regencies.json", "utf8"));
const districts = JSON.parse(fs.readFileSync("districts.json", "utf8"));

// 2. Gabungkan
const regions = provinces.map((prov) => {
  const regencies = city
    .filter((regencies) => regencies.province_id === prov.id)
    .map((regencies) => {
      const cityDistricts = districts.filter((d) => d.regency_id === regencies.id).map((d) => ({ id: d.id, name: d.name, regency_id: d.regency_id }));
      return { id: regencies.id, name: regencies.name, province_id: regencies.province_id, districts: cityDistricts };
    });
  return { id: prov.id, name: prov.name, province: prov.province, regencies: regencies };
});

// 3. Tulis ke file baru
fs.writeFileSync("indonesia_regions.json", JSON.stringify(regions, null, 2));
console.log("Berhasil membuat indonesia_regions.json!");
