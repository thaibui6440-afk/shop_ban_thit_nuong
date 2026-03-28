import { Button } from "antd";
// Nếu bạn muốn dùng icon mặc định thì mới import icon ở đây

function ButtonComponent({
  className, // <--- THÊM DÒNG NÀY
  type,
  size,
  styleButton,
  styleTextButton,
  textButton,
  children,
  icon, // Nhận icon từ props
  ...rest
}) {
  return (
    <Button
      className={className} // <--- QUAN TRỌNG: Gán nó vào đây
      type={type}
      size={size}
      style={styleButton} // Sửa ở đây
      icon={icon} // Dùng icon truyền từ ngoài vào
      {...rest} // Cho phép các thuộc tính khác như onClick hoạt động
    >
      {children}
    </Button>
  );
}

export default ButtonComponent;
