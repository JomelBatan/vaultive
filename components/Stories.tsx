import Story from "@/components/story";
import { STORIES } from "@/constants/mock-data";
import { styles } from "@/styles/feed.styles";
import React from "react";
import { ScrollView } from "react-native";

export default function StoriesSection() {
  return (
    <ScrollView
      horizontal
      showsVerticalScrollIndicator={false}
      style={styles.storiesContainer}
    >
      {STORIES.map((story) => (
        <Story key={story.id} story={story} />
      ))}
    </ScrollView>
  );
}
