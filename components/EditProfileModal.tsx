import { COLORS } from "@/constants/theme";
import { styles } from "@/styles/profile.style";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
type ProfileModel = {
  isVisible: true;
  onClose: () => void;
  data: {
    fullname: string;
    bio: string;
  };
  setData: () => void;
  handleSave: () => void;
};
export default function EditProfileModal({
  isVisible,
  onClose,
  data,
  setData,
  handleSave,
}: any) {
  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={() => onClose()}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.modalContainer}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={() => onClose()}>
                <Ionicons name="close" size={24} color={COLORS.white} />
              </TouchableOpacity>
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Name</Text>
              <TextInput
                style={styles.input}
                value={data.fullname}
                onChangeText={(text) =>
                  setData((prev: any) => ({ ...prev, fullname: text }))
                }
                placeholderTextColor={COLORS.grey}
              />
            </View>
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Bio</Text>
              <TextInput
                style={[styles.input, styles.bioInput]}
                value={data.bio}
                multiline
                numberOfLines={4}
                autoCorrect
                onChangeText={(text) =>
                  setData((prev: any) => ({ ...prev, bio: text }))
                }
                placeholderTextColor={COLORS.grey}
              />
            </View>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </Modal>
  );
}
