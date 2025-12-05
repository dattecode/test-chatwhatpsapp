import { useNavigation, useRoute } from "@react-navigation/native";
import { CameraView, useCameraPermissions, CameraType } from "expo-camera";
import { View, Text, Pressable, TouchableOpacity } from "react-native";
import { useEffect, useRef, useState } from "react";
import { styles } from "./camare.styles";
import { FontAwesomeIcon } from "@fortawesome/react-native-fontawesome";
import {
  faBolt,
  faCircleHalfStroke,
  faClose,
  faRepeat,
} from "@fortawesome/free-solid-svg-icons";
import { PhotoScreen } from "./PhotoScreen";

export const CamareScreen = () => {
  const {
    params: { id, type },
  } = useRoute();
  const navigation = useNavigation();

  const [permission, requestPermission] = useCameraPermissions();

  const cameraRef = useRef(null);

  const [photo, setPhoto] = useState(null);

  const [cameraType, setCameraType] = useState("back"); // 'front' | 'back'

  const [flashMode, setFlashMode] = useState("off"); // 'on' | 'off' | 'auto'

  const handleTakePicture = async () => {
    const takePhoto = await cameraRef.current.takePictureAsync();
    
    if (takePhoto) {
      setPhoto(takePhoto.uri);  
    } else {
      HandleClose();
    }
  };

  const toggleFlash = () => {
    setFlashMode((prev) =>
      prev === "off" ? "on" : prev === "on" ? "auto" : "off"
    );
  };

  const handleCamareType = () => {
    setCameraType((prev) => (prev === "back" ? "front" : "back"));
  };

  const HandleClose = () => {
    navigation.goBack();
  };

  useEffect(() => {
    if (!permission?.granted) {
      requestPermission();
    }
  }, []);

  if (!permission?.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ color: "white" }}>Permiso a la cámara no concedido</Text>
      </View>
    );
  }

  if (photo){
    return (
      <PhotoScreen photo={photo} type={type} chatId={id}/>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        style={styles.camera}
        ref={cameraRef}
        flash={flashMode}
        facing={cameraType}
      />

      {/* Controles superpuestos */}
      <View style={styles.overlay}>
        <View style={styles.overlayButtons}>
          <Pressable onPress={HandleClose}>
            <FontAwesomeIcon icon={faClose} size={40} color="white" />
          </Pressable>
          <TouchableOpacity onPress={toggleFlash}>
            <FontAwesomeIcon
              icon={faBolt}
              size={40}
              color={flashMode === "on" ? "yellow" : "white"}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.overlayBottom}>
        <View style={styles.overlayBottomButtons}>
          <TouchableOpacity onPress={handleTakePicture}>
            <FontAwesomeIcon
              icon={faCircleHalfStroke}
              size={80}
              color="white"
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleCamareType}>
            <FontAwesomeIcon icon={faRepeat} size={40} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
