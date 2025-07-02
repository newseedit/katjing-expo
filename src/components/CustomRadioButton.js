import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CustomRadioButton = ({ label, selected, onPress, showRedDotted  }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[
      styles.radioButtonContainer,
     
    ]}>
      <View style={[styles.radioButton, selected && styles.radioButtonSelected,  showRedDotted && styles.errorBorder ]}>
        {selected && <View style={[styles.radioButtonInner]} />}
      </View>
      <Text style={styles.radioButtonLabel}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  radioButton: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: 'green',
  },
  radioButtonInner: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: 'green',
  },
  radioButtonLabel: {
    marginLeft: 10,
    fontSize: 16,
  },
  errorBorder: {
  borderWidth: 2,
  borderColor: 'red',
  borderStyle: 'dotted',
  borderRadius: 8,
}
});

export default CustomRadioButton;