import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function ImageSlider() {
  return (
    <Swiper className="fixed"
      modules={[Navigation]}
      navigation={true}
      loop={true}
      observer={true}          
      observeParents={true}   
      style={{ width: "40%", height: "520px",marginTop:104 }}
    >
      <SwiperSlide>
        <img
        src="https://play-lh.googleusercontent.com/gvlKi4GfJUgLh6HaVbM1wz_55NVngbs1Icn4t9oDzXIyxSLiT3401TrjAJNpeJs7mKtg1Tm2yTDFv_-mkWxh"
          alt="Football 1"
          style={imgStyle}
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          src="https://play-lh.googleusercontent.com/0nrrxrsCAfxKnU1Xk3jx092Tn_AkcaXiU-pj-t7pT2oYNdSIfnUom5XgbyFj5H6JYic"
          alt="Football 2"
          style={imgStyle}
        />
      </SwiperSlide>

      <SwiperSlide>
        <img
          src="https://about.grabyo.com/wp-content/uploads/2024/07/Laliga.jpg"
          alt="Football 3"
          style={imgStyle}
        />
      </SwiperSlide>



      <SwiperSlide>
        <img
          src="https://1000logos.net/wp-content/uploads/2019/01/French-Ligue-1-Logo-2020-1.png"
          alt="Football 3"
          style={imgStyle}
        />
      </SwiperSlide>


      <SwiperSlide>
        <img
          src="https://play-lh.googleusercontent.com/9cNj8ixTiQx1g0hvrQ8Sh52suPWLEY0m0NZ5SfzsFfFqqGCzP2LfaY-FDl1jBKTOuSWs"
          alt="Football 3"
          style={imgStyle}
        />
      </SwiperSlide>
    </Swiper>
  );
}

const imgStyle = {
  width: "100%",
  height: "520px",
  objectFit: "cover",
  display: "block",
};
