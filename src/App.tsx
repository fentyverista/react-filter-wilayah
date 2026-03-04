import { useEffect, useState } from "react";

//mendefinisikan tipe data
interface Province {
  id: number;
  name: string;
  regencies: Regency[];
}

interface Regency {
  id: number;
  name: string;
  province_id: number;
  districts: District[];
}

interface District {
  id: number;
  name: string;
  regency_id: number;
}

export default function FilterPage() {
  //state untuk menampung semua data provinsi, kota/kabupaten, dan kecamatan yang berupa array of object yang diambil dari file json
  const [regions, setRegions] = useState<Province[]>([]);

  //state untuk menampung id provinsi, kota/kabupaten, dan kecamatan yang dipilih oleh user
  const [selectedProvince, setSelectedProvince] = useState<string>("");
  const [selectedRegency, setSelectedRegency] = useState<string>("");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("");

  //fetch data dari file json dan simpan ke state regions
  useEffect(() => {
    fetch("/data/indonesia_regions.json")
      .then((res) => res.json())
      .then((data: Province[]) => {
        setRegions(data);
        if (data.length > 0) {
          //set default pilihan provinsi ke provinsi pertama di data
          setSelectedProvince(String(data[0].id));
        }
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, []);

  //menampung data kota/kabupaten dan kecamatan yang sesuai dengan id provinsi dan kota/kabupaten yang dipilih oleh user
  const regencies = selectedProvince !== "" ? regions.find((p) => p.id === Number(selectedProvince))?.regencies || [] : [];
  const districts = selectedRegency !== "" ? regencies.find((c) => c.id === Number(selectedRegency))?.districts || [] : [];

  //menampung nama provinsi, kota/kabupaten, kecamatan berdasarkan id yang dipilih
  const provinceName = regions.find((p) => p.id === Number(selectedProvince))?.name || "";
  const regencyName = regencies.find((c) => c.id === Number(selectedRegency))?.name || "";
  const districtName = districts.find((d) => d.id === Number(selectedDistrict))?.name || "";

  // fungsi untuk reset semua pilihan menjadi default
  const buttonReset = () => {
    setSelectedProvince(regions.length > 0 ? String(regions[0].id) : ""); // default provinsi
    setSelectedRegency("");
    setSelectedDistrict("");
  };
  return (
    <>
      <div className="flex min-h-screen">
        {/* sidebar*/}
        <aside className="text-olive-950 flex w-64 flex-col border-r bg-slate-50">
          <div className="flex items-center gap-x-3 px-6 py-4">
            <img src="/globe.svg" alt="Logo" className="h-4 w-4 object-contain" />
            <span className="text-sm font-bold">Frontend Assessment</span>
          </div>
          <div className="flex-1 space-y-2 p-4">
            <p className="mb-8 text-xs text-gray-500">FILTER WILAYAH</p>
            <div className="flex flex-col">
              {/* filter provinsi */}
              <label className="mb-2 text-xs font-semibold text-gray-500">PROVINSI</label>
              <div className="relative">
                <img src="/map.svg" className="pointer-events-none absolute left-2 top-1/4 h-4 w-4 -translate-y-1/2" alt="icon" />
                <select
                  id="province"
                  name="province"
                  className="mb-8 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pl-8 text-sm"
                  value={selectedProvince}
                  onChange={(e) => {
                    setSelectedProvince(e.target.value);
                    setSelectedRegency(""); //reset filter kota/kabupaten ketika provinsi berubah
                    setSelectedDistrict(""); //reset filter kecamatan ketika provinsi berubah
                  }}>
                  {/* menampilkan pilihan provinsi yang diambil dari state regions */}
                  {regions.map((prov) => (
                    <option key={prov.id} value={prov.id}>
                      {prov.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* filter kota/kabupaten */}
              <label className="mb-2 text-xs font-semibold text-gray-500">KOTA/KABUPATEN</label>
              <div className="relative">
                <img src="/city.svg" className="pointer-events-none absolute left-2 top-1/4 h-4 w-4 -translate-y-1/2" alt="icon" />
                <select
                  id="regency"
                  name="regency"
                  className="mb-8 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pl-8 text-sm"
                  value={selectedRegency}
                  onChange={(e) => {
                    setSelectedRegency(e.target.value);
                  }}>
                  <option value="">Pilih Kota/Kabupaten</option>
                  {/* menampilkan pilihan kota/kabupaten yang sesuai dengan provinsi yang dipilih */}
                  {regencies.map((regency) => (
                    <option key={regency.id} value={regency.id}>
                      {regency.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* filter kecamatan */}
              <label className="mb-2 text-xs font-semibold text-gray-500">KECAMATAN</label>
              <div className="relative">
                <img src="/pin.svg" className="pointer-events-none absolute left-2 top-1/4 h-4 w-4 -translate-y-1/2" alt="icon" />
                <select
                  id="district"
                  name="district"
                  className="mb-8 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pl-8 text-sm"
                  disabled={!selectedRegency}
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}>
                  <option value="">Pilih Kecamatan</option>
                  {/* menampilkan pilihan kecamatan yang sesuai dengan kota/kabupaten yang dipilih */}
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* button reset untuk mengembalikan semua pilihan menjadi default */}
              <button onClick={buttonReset} className="flex items-center justify-center space-x-2 rounded-lg border border-sky-400 bg-sky-50 px-6 py-3 font-semibold shadow hover:bg-sky-100">
                <img src="/filteroff.svg" alt="icon" className="h-4 w-4" />
                <span className="text-xs text-gray-500">RESET</span>
              </button>
            </div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col">
          <header className="flex items-center justify-between border-b px-6 py-4">
            {/* breadcrumb untuk menampilkan nama provinsi, kota/kabupaten, kecamatan yang dipilih */}
            <nav className="breadcrumb text-xs text-gray-500">
              <ol className="flex space-x-2">
                {provinceName && (
                  <>
                    <li>{provinceName}</li>
                    {regencyName && <li>/ {regencyName}</li>}
                    {districtName && <li className="text-sky-400">/ {districtName}</li>}
                  </>
                )}
              </ol>
            </nav>
          </header>

          {/* tampilan utama berisi nama provinsi, kota/kabupaten, kecamatan yang dipilih */}
          <main className="flex flex-1 flex-col items-center bg-slate-50 p-6">
            <p className="mb-4 text-xs text-sky-400">PROVINSI</p>
            <span className="mb-8 text-4xl font-bold">{provinceName}</span>
            <img src="/arrow.svg" alt="icon" className="mb-8 h-4 w-4" />

            <p className="mb-4 text-xs text-sky-400">KOTA / KABUPATEN</p>
            <span className="mb-8 text-4xl font-bold">{regencyName}</span>
            <img src="/arrow.svg" alt="icon" className="mb-8 h-4 w-4" />

            <p className="mb-4 text-xs text-sky-400">KECAMATAN</p>
            <span className="mb-8 text-4xl font-bold">{districtName}</span>
            <img src="/arrow.svg" alt="icon" className="mb-8 h-4 w-4" />
          </main>
        </div>
      </div>
    </>
  );
}
