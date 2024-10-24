import { useState } from "react";
import Markdown from "react-native-markdown-display";
import { Platform, TextInput, View } from "react-native";

export default function New() {
  const [text, setText] = useState("Hello, *world*!");

  return (
    <View className="flex-1 bg-white">
      <TextInput value={text} onChangeText={setText} multiline />
      <Markdown>{text}</Markdown>
    </View>
  );
}
