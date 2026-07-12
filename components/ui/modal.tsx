import { useEffect, useRef } from 'react';
import { Animated, Dimensions, Modal as RNModal, TouchableWithoutFeedback, View } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export function Modal({ visible, onClose, title, children }: Props) {
  const translateY = useRef(new Animated.Value(Dimensions.get('window').height)).current;

  useEffect(() => {
    if (visible) {
      Animated.spring(translateY, { toValue: 0, useNativeDriver: true, damping: 20, stiffness: 200 }).start();
    } else {
      translateY.setValue(Dimensions.get('window').height);
    }
  }, [visible]);

  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View className="flex-1 bg-black/40 justify-end">
          <TouchableWithoutFeedback>
            <Animated.View
              style={{ transform: [{ translateY }] }}
              className="rounded-t-3xl bg-white px-5 pb-8 pt-5"
            >
              {title && (
                <View className="mb-5 flex-row items-center justify-between">
                  <View>
                    <View className="mx-auto mb-2 h-1 w-10 rounded-full bg-gray-300" />
                    <View className="h-5" />
                  </View>
                </View>
              )}
              {children}
            </Animated.View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </RNModal>
  );
}
