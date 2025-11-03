import React from 'react';
import { Platform, View, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      iframe: any;
    }
  }
}

type InAppWebProps = {
  uri: string;
};

export function InAppWeb({ uri }: InAppWebProps) {
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <iframe src={uri} style={styles.iframe as any} />
      </View>
    );
  }
  return <WebView source={{ uri }} style={{ flex: 1 }} />;
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  iframe: { borderWidth: 0, width: '100%', height: '100%' },
});


