import { Button, Stack } from "@mui/material";
import storageService from "../../storage/storageService";
import { STORAGE_KEYS } from "../../storage/storageKeys";

const DashboardPage = () => {
  const handleSave = () => {
    storageService.set(STORAGE_KEYS.GOALS, [
      {
        id: 1,
        title: "Learn React",
      },
    ]);

    console.log("Saved");
  };

  const handleLoad = () => {
    const goals = storageService.get(STORAGE_KEYS.GOALS);

    console.log(goals);
  };

  const handleClear = () => {
    storageService.remove(STORAGE_KEYS.GOALS);

    console.log("Removed");
  };

  return (
    <Stack spacing={2}>
      <Button onClick={handleSave}>Save</Button>

      <Button onClick={handleLoad}>Load</Button>

      <Button onClick={handleClear}>Remove</Button>
    </Stack>
  );
};

export default DashboardPage;
