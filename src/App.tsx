import { useState } from "react";
import Card, { CardBody } from "./components/Card";
import List, { type ISong } from "./components/List";

function App() {
  const [songList, setSongList] = useState<ISong[]>([
    {
      album: "https://img.daisyui.com/images/profile/demo/1@94.webp",
      artist: "Dio Lupa",
      title: "Remaining Reason",
    },
    {
      album: "https://img.daisyui.com/images/profile/demo/4@94.webp",
      artist: "Ellie Beilish",
      title: "Bears of a fever",
    },
  ]);
  const [selectedSong, setSelectedSong] = useState<ISong>();
  const [isLoadingPlaylist, setIsLoadingPlaylist] = useState(false);
  const handlePlay = (song: ISong) => {
    console.log("Playing song", song);
    setSelectedSong(song);
  };
  const handleRefreshPlaylist = () => {
    setIsLoadingPlaylist(!isLoadingPlaylist);
    setTimeout(() => {
      setIsLoadingPlaylist(false);
      setSongList([
        {
          album: "https://img.daisyui.com/images/profile/demo/1@94.webp",
          artist: "Dio Lupa",
          title: "Remaining Reason",
        },
        {
          album: "https://img.daisyui.com/images/profile/demo/4@94.webp",
          artist: "Ellie Beilish",
          title: "Bears of a fever",
        },
      ]);
    }, 2000);
  };

  const handleAddSong = () => {
    setSongList([
      ...songList,
      {
        album: "https://img.daisyui.com/images/profile/demo/3@94.webp",
        artist: "Sabrino Gardener",
        title: "Cappuccino",
      },
    ]);
  };

  const handleDeleteSong = () => {
    setSongList(songList.slice(0, -1));
  };

  const songListRender = songList.length !== 0 && (
    <List songs={songList} onPlay={handlePlay} />
  );
  return (
    <>
      <Card albumArt={selectedSong?.album}>
        <CardBody
          title={selectedSong?.title || "No song selected"}
          description={selectedSong?.artist || "Please select a song to play"}
          onRefreshPlaylist={handleRefreshPlaylist}
          isLoading={isLoadingPlaylist}
          onAddSong={handleAddSong}
          onDeleteSong={handleDeleteSong}
        >
          {isLoadingPlaylist ? "Loading..." : "Refresh Playlist"}
        </CardBody>
      </Card>
      {songListRender}
    </>
  );
}

export default App;
