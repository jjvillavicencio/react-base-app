import AddButton from "./AddButton";
import DeleteButton from "./DeleteButton";

interface ICardProps {
  children: React.ReactNode;
  albumArt?: string;
}

function Card(props: ICardProps) {
  const { children, albumArt } = props;
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
      <figure>
        <img
          src={
            albumArt || "https://dummyimage.com/500x300.png?text=No%20Playing"
          }
          alt="Shoes"
        />
      </figure>
      <div className="card-body">{children}</div>
    </div>
  );
}

interface ICardBodyProps {
  title: string;
  description: string;
  children: React.ReactNode;
  isLoading: boolean;
  onRefreshPlaylist?: () => void;
  onAddSong?: () => void;
  onDeleteSong?: () => void;
}

export function CardBody(props: ICardBodyProps) {
  const {
    title,
    description,
    children,
    onRefreshPlaylist,
    isLoading,
    onAddSong,
    onDeleteSong,
  } = props;
  return (
    <>
      <h2 className="card-title">{title}</h2>
      <p>{description}</p>
      <div className="card-actions justify-end">
        <AddButton onClick={onAddSong} />
        <DeleteButton onClick={onDeleteSong} />
        <button
          disabled={isLoading}
          className={"btn btn-primary" + (isLoading ? " btn-disabled" : "")}
          onClick={onRefreshPlaylist}
        >
          {children}
        </button>
      </div>
    </>
  );
}

export default Card;
