import { Stack } from "expo-router";
import { StackScreen } from "expo-router/build/layouts/stack-utils/StackScreen.js";

export default function MainLayout() {
  return (
    <Stack>
      <StackScreen name="index" options={{ headerShown: false }}></StackScreen>
      <StackScreen name="(auth)/signup/page" options={{ headerShown: false }}></StackScreen>
      <StackScreen name="(panel)/profire/page" options={{ headerShown: false }}></StackScreen>
    </Stack>
  );
}
