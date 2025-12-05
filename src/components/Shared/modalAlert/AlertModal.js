import { View, Text, Modal, Pressable } from "react-native";

import { styles } from "./alertModal.styles";

export const AlertModal = (props) => {
  const { onClose, title, textMessage, action } = props;
  return (
    <Modal transparent={true} animationType="fade">
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
            <Pressable style={styles.btn} onPress={onClose}>
              <Text style={styles.textClose}>x</Text>
            </Pressable>
          </View>

          <Text style={styles.text}>
            {textMessage}
          </Text>

          <View style={styles.btnContainer}>
            <Pressable style={styles.btnCancel} onPress={onClose}>
              <Text style={styles.textCancel}>cancelar</Text>
            </Pressable>
            <Pressable
              style={styles.btnConfirm}
              onPress={action}
            >
              <Text style={styles.textConfirm}>aceptar</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
};
