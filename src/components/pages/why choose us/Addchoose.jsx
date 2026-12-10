import axios from 'axios'
import { useEffect, useState } from 'react'
import { BsFileArrowDownFill } from 'react-icons/bs'
import { useNavigate, useParams } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'

export default function Addchoose() {
  let { id } = useParams() //ye main jsx se id le rha hai (id jo edit pe click krne pe url me aata hai)
  let navigate = useNavigate()

  let [image, setimage] = useState('https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/1665px-No-Image-Placeholder.svg.png')

  let apibaseurl = import.meta.env.VITE_APIBASEURL
  let [formchoose, setformchoose] = useState({
    chooseNameNew: "",
    chooseImageNew: "",
    chooseOrderNew: ""
  })

  let getchooseValue = (e) => {
    let obj = { ...formchoose }
    let inputName = e.target.name
    let inputValue = e.target.value
    obj[inputName] = inputValue
    setformchoose(obj)
  }

  let Savechoose = (e) => {
    e.preventDefault()

    let formVal = new FormData(e.target)
    if (id) {
      //update
      axios.put(`${apibaseurl}/wchoose/update/${id}`,formVal)
        .then((res) => res.data)
        .then((finalres) => {
          if (finalres.status == 1) {
            console.log("final", finalres.data)
            toast.success(finalres.msg)
            setformchoose({
              chooseNameNew: "",  //for  page reset
              chooseImageNew: "",
              chooseOrderNew: "",
            })
            setTimeout(() => {
              navigate("/addchoose/view")
            }, 2000);
          }
          else {
            toast.error(finalres.error)
          }
        })
    }

    axios.post(`${apibaseurl}/wchoose/create`, formVal)
      .then((res) => res.data)
      .then((finalres) => {
        console.log(finalres)
        if (finalres.status == 1) {
          toast.success(finalres.msg)
          setformchoose({
            chooseNameNew: "",  //for  page reset
            chooseImageNew: "",
            chooseOrderNew: "",
          })
          setTimeout(() => {
            navigate("/wchoose/viewchoose")
          }, 2000);
        }
        else {
          toast.error(finalres.error)
        }
      })
  }

  useEffect(() => {
    setformchoose(
      {
        chooseNameNew: "",
        chooseOrderNew: "",
        chooseMessageNew: ""
      }
    )
    if (id) {
      axios.get(`${apibaseurl}/wchoose/edit-wchoose/${id}`)
        .then((res) => res.data)
        .then((finalRes) => {
          setformchoose({
            chooseNameNew: finalRes.chooseData.chooseNameNew,
            chooseOrderNew: finalRes.chooseData.chooseOrderNew,
            chooseMessageNew: finalRes.chooseData.chooseMessageNew,
          })
        })
    }
  }, [id])

  let funObj = id ? "Edit" : "Add"

  return (
    <>
      <style>{`
        @keyframes chooseBorderRotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        .choose-border-shell {
          position: relative;
          padding: 2px;
          overflow: hidden;
          background: rgba(255, 255, 255, 0.2);
        }

        .choose-border-shell::before {
          content: "";
          position: absolute;
          top: -250%;
          left: -250%;
          width: 600%;
          height: 600%;
          background: conic-gradient(
            #00f5d4 0deg 65deg,
            #ff2a85 65deg 130deg,
            #ffe600 130deg 195deg,
            transparent 195deg 360deg
          );
          animation: chooseBorderRotate 2.4s linear infinite;
          z-index: 0;
        }

        .auto-rounded-line {
          border-radius: 10px;
        }

        .auto-rounded-input {
          position: relative;
          z-index: 1;
          display: block;
          width: 100%;
          border-radius: 8px;
          background: #1b1440;
          color: #ffffff;
          padding: 9px 12px;
          border: none;
          outline: none;
        }

        .auto-rounded-input::placeholder {
          color: rgba(255, 255, 255, 0.65);
        }

        .auto-rounded-img-wrap {
          border-radius: 10px;
        }

        .auto-rounded-img-inner {
          position: relative;
          z-index: 1;
          width: 100%;
          height: 100%;
          border-radius: 8px;
          overflow: hidden;
          background: #1b1440;
        }

        .auto-rounded-btn-wrap {
          border-radius: 10px;
          display: inline-block;
        }

        .auto-rounded-btn {
          position: relative;
          z-index: 1;
          display: block;
          border-radius: 8px;
          background: #7e22ce;
          color: #ffffff;
          padding: 12px 20px;
          border: none;
          cursor: pointer;
        }

        .auto-rounded-btn:hover {
          background: #6b21a8;
        }
      `}</style>

      <section
        style={{
          backgroundColor: '#340481',
          backgroundImage: `
            radial-gradient(at 15% 20%, rgba(183, 121, 240, 0.55) 0px, transparent 50%),
            linear-gradient(135deg, #540491 0%, #05f4e88e 55%, #9680e9 100%)
          `,
        }}
        className="border border-white/15 shadow-xl m-5 rounded-xl"
      >
        <ToastContainer />
        <div className="py-3">
          <h1 className="mx-3 justify-center font-bold text-2xl">Add why choose us</h1>
          <hr />
          <form onSubmit={Savechoose}>
            <h1 className="pt-2 mx-2 font-bold">choose Image</h1>

            <div className="flex items-start">
              {/* Image upload box with rounded animated border */}
              <div className="choose-border-shell auto-rounded-img-wrap w-60 h-60 m-3 shrink-0">
                <div className="auto-rounded-img-inner relative flex items-center justify-center">
                  {/* Image preview */}
                  <img src={image} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />

                  {/* Remove image button */}
                  <button
                    onClick={() => setimage('https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/No-Image-Placeholder.svg/1665px-No-Image-Placeholder.svg.png')}
                    type='button'
                    className='z-30 absolute right-1.5 top-1.5 cursor-pointer bg-black/50 rounded-full px-1.5 py-0.5 text-sm text-white'
                  >
                    &#10060;
                  </button>

                  {/* Center upload icon */}
                  <div className="relative z-10 flex items-center justify-center w-full h-full bg-black/30 pointer-events-none">
                    <BsFileArrowDownFill className="text-white text-4xl" />
                  </div>

                  {/* Hidden file input */}
                  <input
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setimage(URL.createObjectURL(e.target.files[0]))
                      }
                    }}
                    name='chooseImageNew'
                    id="dropzone"
                    type="file"
                    className="z-20 absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
              </div>

              {/* Right side inputs */}
              <div className="py-2 text-1xl mx-3 w-full">
                <label className="font-bold mx-4">Title Name </label>
                <div className="choose-border-shell auto-rounded-line w-[95%] my-2 mx-5">
                  <input
                    onChange={getchooseValue}
                    value={formchoose.chooseNameNew}
                    name='chooseNameNew'
                    className="auto-rounded-input"
                    type="text"
                    placeholder="choose"
                  />
                </div>

                <label className="font-bold mx-4">Order</label>
                <div className="choose-border-shell auto-rounded-line w-[95%] my-2 mx-5">
                  <input
                    onChange={getchooseValue}
                    value={formchoose.chooseOrderNew}
                    name='chooseOrderNew'
                    className="auto-rounded-input"
                    type="number"
                    placeholder="Order"
                  />
                </div>

                <label className="font-bold mx-4">Descripiton</label>
                <div className="choose-border-shell auto-rounded-line w-[95%] my-2 mx-5">
                  <input
                    onChange={getchooseValue}
                    value={formchoose.chooseMessageNew}
                    name='chooseMessageNew'
                    className="auto-rounded-input"
                    type="text"
                    placeholder="choose"
                  />
                </div>
              </div>
            </div>

            {/* Submit button with clean rounded animated border */}
            <div className="mt-9 mx-3">
              <div className="choose-border-shell auto-rounded-btn-wrap">
                <button className="auto-rounded-btn" type='submit'>
                  {id ? "Edit Choose us" : "Add Choose us"}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}