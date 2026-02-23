type Props = {
  onClick?: () => void;
};

function DeleteButton({ onClick }: Props) {
  return (
    <button className="btn btn-secondary" onClick={onClick}>
      Eliminar
    </button>
  );
}

export default DeleteButton;
