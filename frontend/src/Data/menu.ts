import calibration from "../assets/images/menuImages/calibration.png";
import repair from "../assets/images/menuImages/repairing1-1.png";
import labdesign from "../assets/images/menuImages/labdesign1-1.png";
export const menu = [
  {
    id: 1,
    title: "Hiệu chuẩn - Sửa chữa",

    children: [
      {
        id: 1,
        title: "Hiệu chuẩn thiết bị",
        image: calibration,
        link: "/hieu-chuan",
      },
      {
        id: 2,
        title: "Sửa chữa thiết bị",
        image: repair,
        link: "/sua-chua",
      },
      {
        id: 3,
        title: "Thiết kế phòng thí nghiệm",
        image: labdesign,
        link: "/phong-thi-nghiem",
      },
    ],
  },

  {
    id: 2,
    title: "Thiết bị thử nghiệm",
    link: "/thiet-bi",
  },

  {
    id: 3,
    title: "Vật tư thử nghiệm",
    link: "/vat-tu",
  },

  {
    id: 4,
    title: "Phòng điều kiện chuẩn",
    link: "/phong-dieu-kien",
  },

  {
    id: 5,
    title: "Hệ thống hút màu tự động",
    link: "/he-thong-hut-mau",
  },
];