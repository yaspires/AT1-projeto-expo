import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  Button,
  TouchableOpacity,
  Pressable,
  Modal,
  SafeAreaView,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';

const GITHUB_USERNAME = 'yaspires';
const USER_NAME = 'Yasmin Pires';
const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
const GITHUB_PIC_URL = `https://github.com/${GITHUB_USERNAME}.png`;

export default function ProfileTabScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Image
          source={{ uri: GITHUB_PIC_URL }}
          style={styles.profileImage}
        />

        <Text style={styles.nameText}>{USER_NAME}</Text>
        <TouchableOpacity
          style={styles.touchable}
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.buttonText}>ABRIR PERFIL NO GITHUB</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.touchable}
          onPress={() => alert('Você tocou no TouchableOpacity!')}
        >
          <Text style={styles.buttonText}>TouchableOpacity</Text>
        </TouchableOpacity>
        <Pressable
          style={({ pressed }: { pressed: boolean }) => [
            styles.pressable,
            { opacity: pressed ? 0.6 : 1.0 },
          ]}
          onPress={() => alert('Você tocou no Pressable!')}
        >
          <Text style={styles.buttonText}>Pressable</Text>
        </Pressable>
        <Modal
          animationType="slide"
          visible={modalVisible}
          onRequestClose={() => {
            setModalVisible(false);
          }}
        >
          <SafeAreaView style={styles.modalSafeArea}>
            <View style={styles.webViewWrapper}>
              <WebView source={{ uri: GITHUB_URL }} style={{ flex: 1 }} />
            </View>
            <Button
              title="Fechar"
              onPress={() => setModalVisible(false)}
              color="#4a148c" 
            />
          </SafeAreaView>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F2FF',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'transparent',
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#4a148c', 
    marginBottom: 20,
  },
  nameText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#4a148c',
    marginBottom: 30,
  },
  touchable: {
    backgroundColor: '#4a148c',
    paddingVertical: 15,
    paddingHorizontal: 15,
    width: '85%',
    borderRadius: 25,
    alignItems: 'center',
    marginVertical: 10,
  },
  pressable: {
    backgroundColor: '#4a148c',
    paddingVertical: 15,
    paddingHorizontal: 15,
    width: '85%',
    borderRadius: 25,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  modalSafeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  webViewWrapper: {
    flex: 1,
    paddingTop: Platform.OS === 'ios' ? 20 : 0,
  }
});