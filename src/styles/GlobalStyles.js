import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root {
    /* Khai báo biến */
    --width-image-card:240px;
    --color-container:#e7e3e3;
    --white-color: #fff;
    --black-color:#000;
    --primary-color: #0b090a;
    --text-color: #333;
    --border-color: rgb(250 253 255);
    --star-color: #fadb14;
    --font-main: 'Inter', sans-serif;
    --border-color:#d9d9d9;
  } /* <--- Phải đóng ngoặc nhọn của :root */
`; /* <--- Phải có dấu đóng backtick và chấm phẩy */
