import { View, Text, ScrollView, StyleSheet } from "react-native";
import { ItemText } from "./ItemText/ItemText";
import { useRef, useEffect } from "react";
import { ItemImage } from "./ItemImage/ItemImage";

export const ListMessages = (props) => {
  const { messages } = props;

  const scrollViewRef = useRef(null);

  useEffect(() => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  return (
    <ScrollView
      style={styles.content}
      alwaysBounceVertical={false}
      ref={scrollViewRef}
    >
      {messages.map((message) => {
        if (message.type === "text") {
          return <ItemText key={message._id} message={message} />;
        }
        if (message.type === "image") {
          return <ItemImage key={message._id} image={message} />
        }
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    padding: 10,
    flex: 1,
    marginBottom: 30,
  },
});
