import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {

  // Default image
  const previewImage =
    "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg";

  const navigate = useNavigate();

  const apibaseurl = import.meta.env.VITE_APIBASEURL;

  // Actual image files
  const [productImage, setProductImage] = useState(null);
  const [backImage, setBackImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);

  // Image preview URLs
  const [productPreview, setProductPreview] = useState(previewImage);
  const [backPreview, setBackPreview] = useState(previewImage);
  const [galleryPreview, setGalleryPreview] = useState([]);

  // Other form data
  const [parentData, setparentData] = useState([]);
  const [subcateData, setsubcateData] = useState([]);
  const [subsubcateData, setsubsubcateData] = useState([]);
  const [colors, setcolors] = useState([]);
  const [materData, setmaterData] = useState([]);

  // Product Save Function
  const productSave = (e) => {
    e.preventDefault();

    const formValue = new FormData(e.target);

    // Main product image
    if (productImage) {
      formValue.append("productImage", productImage);
    }

    // Back image
    if (backImage) {
      formValue.append("backImage", backImage);
    }

    // Gallery images
    galleryImages.forEach((file) => {
      formValue.append("productGallery", file);
    });

    axios.post(`${apibaseurl}/product/create`, formValue)
      .then((res) => {
        console.log("Product Added:", res.data);

        setTimeout(() => {
          navigate("/addproduct/viewproduct");
        }, 1000);
      })
      .catch((error) => {
        console.log("PRODUCT ERROR:", error.response?.data);
        console.log("ERROR MESSAGE:", error.message);
      });
  };

  // Get Parent Category
  const getparentcateData = () => {
    axios.get(`${apibaseurl}/product/parent-category`)
      .then((res) => res.data)
      .then((finalRes) => {``
        setparentData(finalRes.categoryData);
      })
      .catch((error) => {
        console.log("Parent Category Error:", error);
      });
  };

  // Get Sub Category
  const getsubcategoryData = (sid) => {
    axios.get(`${apibaseurl}/subsubcategory/sub-category/${sid}`)
      .then((res) => res.data)
      .then((finalRes) => {
        setsubcateData(finalRes.subcategoryyData);
        setsubsubcateData([]);
      })
      .catch((error) => {
        console.log("Sub Category Error:", error);
      });
  };

  // Get Sub Sub Category
  const getsubsubCategoryData = (sId) => {
    axios.get(`${apibaseurl}/product/sub-subcategory/${sId}`)
      .then((res) => res.data)
      .then((finalRes) => {
        setsubsubcateData(finalRes.subsubcategoryData);
      })
      .catch((error) => {
        console.log("Sub Sub Category Error:", error);
      });
  };

  // Get Colors
  const getColorsData = () => {
    axios.get(`${apibaseurl}/product/colors`)
      .then((res) => res.data)
      .then((finalRes) => {
        setcolors(finalRes.ColorData);
      })
      .catch((error) => {
        console.log("Color Error:", error);
      });
  };

  // Get Materials
  const materialsData = () => {
    axios.get(`${apibaseurl}/product/material`)
      .then((res) => res.data)
      .then((finalRes) => {
        setmaterData(finalRes.mateData);
      })
      .catch((error) => {
        console.log("Material Error:", error);
      });
  };

  useEffect(() => {
    getparentcateData();
    getColorsData();
    materialsData();
  }, []);

  return (
    <section className="border rounded-md bg-white shadow m-5 p-5 bg-gradient-to-tr from-red-100 via-green-50 to-yellow-50">

      <h1 className="font-bold text-5xl mb-4 text-center font-serif bg-gradient-to-r from-red-500 via-green-500 to-blue-500 bg-clip-text text-transparent border-b-4 border-dashed border-pink-500 inline-block">
        ADD PRODUCT
      </h1>

      <hr />

      <form onSubmit={productSave}>

        <div className="grid grid-cols-[30%_70%] gap-3 mt-6">

          {/* LEFT COLUMN - IMAGES */}

          <div className="mx-2">

            {/* Product Image */}

            <h2 className="font-semibold text-2xl">
              Product Image
            </h2>

            <div className="border relative h-[200px] w-full mb-5">

              <span
                onClick={() => {
                  setProductImage(null);
                  setProductPreview(previewImage);
                }}
                className="text-[30px] cursor-pointer text-purple-600 absolute right-5 z-10"
              >
                &times;
              </span>

              <label
                htmlFor="productImage"
                className="block h-full w-full cursor-pointer"
              >

                <input
                  type="file"
                  id="productImage"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (file) {
                      setProductImage(file);
                      setProductPreview(URL.createObjectURL(file));
                    }
                  }}
                />

                <img
                  src={productPreview}
                  alt="Product Preview"
                  className="h-full w-full object-contain"
                />

              </label>

            </div>

            {/* Back Image */}

            <h2 className="font-semibold text-2xl mt-4">
              Back Image
            </h2>

            <div className="border relative h-[200px] w-full mb-5">

              <span
                onClick={() => {
                  setBackImage(null);
                  setBackPreview(previewImage);
                }}
                className="text-[30px] cursor-pointer text-purple-600 absolute right-5 z-10"
              >
                &times;
              </span>

              <label
                htmlFor="backImage"
                className="block h-full w-full cursor-pointer"
              >

                <input
                  type="file"
                  id="backImage"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files[0];

                    if (file) {
                      setBackImage(file);
                      setBackPreview(URL.createObjectURL(file));
                    }
                  }}
                />

                <img
                  src={backPreview}
                  alt="Back Image"
                  className="h-full w-full object-contain"
                />

              </label>

            </div>

            {/* Gallery Images */}

            <h2 className="font-semibold text-2xl mt-4">
              Gallery Images
            </h2>

            <div className="border relative min-h-[200px] w-full mb-5">

              <span
                onClick={() => {
                  setGalleryImages([]);
                  setGalleryPreview([]);
                }}
                className="text-[30px] cursor-pointer text-purple-600 absolute right-5 top-0 z-10"
              >
                &times;
              </span>

              <label className="block min-h-[200px] w-full cursor-pointer">

                <input
                  type="file"
                  multiple
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    const files = Array.from(e.target.files);

                    setGalleryImages(files);

                    setGalleryPreview(
                      files.map((file) =>
                        URL.createObjectURL(file)
                      )
                    );
                  }}
                />

                {galleryPreview.length === 0 ? (

                  <div className="flex items-center justify-center min-h-[200px] text-gray-400">
                    Click to upload gallery images
                  </div>

                ) : (

                  <div className="grid grid-cols-3 gap-3 p-3">

                    {galleryPreview.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`Gallery ${index + 1}`}
                        className="h-24 w-full object-cover rounded"
                      />
                    ))}

                  </div>

                )}

              </label>

            </div>

          </div>

          {/* RIGHT COLUMN - PRODUCT DETAILS */}

          <div className="grid grid-cols-2 gap-x-3 gap-y-0">

            <div>
              <label className="font-semibold">
                Product Name
              </label>

              <input
                name="productName"
                className="border p-2 w-full rounded-md bg-white"
                type="text"
                placeholder="Product Name"
              />
            </div>

            <div>
              <label className="font-semibold block">
                Sub Parent Category
              </label>

              <select
                onChange={(e) => getsubcategoryData(e.target.value)}
                className="border py-2 w-full rounded-md bg-white"
                name="parentCategory"
              >
                <option value="">Nothing Select</option>

                {parentData.map((Obj) => (
                  <option key={Obj._id} value={Obj._id}>
                    {Obj.categoryName}
                  </option>
                ))}

              </select>
            </div>

            <div>
              <label className="font-semibold">
                Select Sub Category
              </label>

              <select
                onChange={(e) => getsubsubCategoryData(e.target.value)}
                className="border py-2 w-full rounded-md bg-white"
                name="subCategoryData"
              >
                <option value="">Nothing Select</option>

                {subcateData.map((Obj) => (
                  <option key={Obj._id} value={Obj._id}>
                    {Obj.subcategoryName}
                  </option>
                ))}

              </select>
            </div>

            <div>
              <label className="font-semibold">
                Select Sub Sub Category
              </label>

              <select
                className="border py-2 w-full rounded-md bg-white"
                name="subsubCategoryData"
              >
                <option value="">Nothing Select</option>

                {subsubcateData.map((Obj) => (
                  <option key={Obj._id} value={Obj._id}>
                    {Obj.subsubcategoryName}
                  </option>
                ))}

              </select>
            </div>

            <div>
              <label className="font-semibold">
                Select Material
              </label>

              <select
                className="border py-2 w-full rounded-md bg-white"
                name="productMaterial"
              >
                <option value="">Nothing Select</option>

                {materData.map((mateObj) => (
                  <option key={mateObj._id} value={mateObj._id}>
                    {mateObj.materialName}
                  </option>
                ))}

              </select>
            </div>

            <div>
              <label className="font-semibold">
                Select Color
              </label>

              <select
                className="border py-2 w-full rounded-md bg-white"
                name="productColor"
              >
                <option value="">Nothing Select</option>

                {colors.map((Cobj) => (
                  <option key={Cobj._id} value={Cobj._id}>
                    {Cobj.colorName}
                  </option>
                ))}

              </select>
            </div>

            <div>
              <label className="font-semibold">
                Select Product Type
              </label>

              <select
                className="border py-2 w-full rounded-md bg-white"
                name="productType"
              >
                <option value="">Nothing Select</option>
                <option value="Featured">Featured</option>
                <option value="New Arrivals">New Arrivals</option>
                <option value="Onsale">Onsale</option>
                <option value="Best Selling">Best Selling</option>
                <option value="Premium">Premium</option>
                <option value="Exclusive">Exclusive</option>
                <option value="Hot Deal">Hot Deal</option>
                <option value="Flash Sale">Flash Sale</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">
                Is Best Selling
              </label>

              <select
                className="border py-2 w-full rounded-md bg-white"
                name="isSelling"
              >
                <option value="">Nothing Select</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">
                Is Top Rated
              </label>

              <select
                className="border py-2 w-full rounded-md bg-white"
                name="topRated"
              >
                <option value="">Nothing Select</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">
                Is Upsell
              </label>

              <select
                className="border py-2 w-full rounded-md bg-white"
                name="isUpsell"
              >
                <option value="">Nothing Select</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">
                Actual Price
              </label>

              <input
                className="border p-2 w-full rounded-md bg-white"
                name="actulPrice"
                type="text"
                placeholder="Actual Price"
              />
            </div>

            <div>
              <label className="font-semibold">
                Sale Price
              </label>

              <input
                className="border p-2 w-full rounded-md bg-white"
                name="salePrice"
                type="text"
                placeholder="Sale Price"
              />
            </div>

            <div>
              <label className="font-semibold">
                Total in Stocks
              </label>

              <input
                className="border p-2 w-full rounded-md bg-white"
                name="isStock"
                type="text"
                placeholder="Stock"
              />
            </div>

            <div>
              <label className="font-semibold">
                Order
              </label>

              <input
                className="border p-2 w-full rounded-md bg-white"
                name="productOrder"
                type="text"
                placeholder="Product Order"
              />
            </div>

          </div>

        </div>

        {/* PRODUCT DESCRIPTION */}

        <div className="mt-4">

          <label className="font-semibold text-lg">
            Description
          </label>

          <div className="border p-2 flex items-center gap-2 mt-2">

            <select
              type="button"
              className="border px-2 py-1 rounded-md bg-white"
            >
              <option>Normal</option>
              <option>Heading 1</option>
              <option>Heading 2</option>
              <option>Heading 3</option>
            </select>

            <span className="mx-2">|</span>

            <button type="button" className="border px-2 py-1 rounded">
              B
            </button>

            <button type="button" className="border px-2 py-1 rounded italic">
              I
            </button>

            <button type="button" className="border px-2 py-1 rounded underline">
              U
            </button>

            <button type="button" className="border px-2 py-1 rounded">
              🔗
            </button>

            <button type="button" className="border px-2 py-1 rounded">
              List
            </button>

            <button type="button" className="border px-2 py-1 rounded">
              1.
            </button>

            <button type="button" className="border px-2 py-1 rounded">
              Tx
            </button>

          </div>

          <textarea
            className="w-full border p-3 rounded-md bg-white min-h-[200px] mt-1"
            name="productDesc"
            placeholder="Write description here..."
          ></textarea>

        </div>

        <button
          type="submit"
          className="mt-6 bg-purple-600 text-white px-5 py-2 rounded-md cursor-pointer"
        >
          Add Product
        </button>

      </form>

    </section>
  );
}
