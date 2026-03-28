import { useState } from "react";
import { WrapperInputStyle } from "./styled";
function InputFormComponent(props) {
  const [valueInput, setValueInput] = useState("");
  const { placeholder = "Nhập text", ...rest } = props;
  const handleOnChangeInput = (e) => {
    // 3. Lấy giá trị thực tế từ sự kiện gõ phím
    setValueInput(e.target.value);
  };
  return (
    <WrapperInputStyle
      placeholder={placeholder}
      value={valueInput}
      onChange={handleOnChangeInput}
      {...rest}
    />
  );
}

export default InputFormComponent;
