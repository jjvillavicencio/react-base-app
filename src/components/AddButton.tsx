type Props = {
  onClick?: () => void;
};

const AddButton = ({ onClick }: Props) => {
  return (
    <button className="btn btn-primary" onClick={onClick}>
      Agregar
    </button>
  );
};

export default AddButton;
