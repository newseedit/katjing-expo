import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const CustomCheckboxButton = ({ label, selected, onPress, showRedDotted  }) => {
    const checkboxCheckContent = () => {
        if (selected) {
            return (<Text style={styles.checkboxButtonInner}>✓</Text>);
        }
        else{
            return null;
        }
    };
        return (
    <TouchableOpacity onPress={onPress} style={[
      styles.checkboxButtonContainer,
     
    ]}>
      <View style={[styles.checkboxButton, selected && styles.checkboxButtonSelected,  showRedDotted && styles.errorBorder ]}>
        { checkboxCheckContent()}
      </View>
      <Text style={styles.checkboxButtonLabel}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
    checkboxButtonContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 5,
    },
    checkboxButton: {
        height: 20,
        width: 20,
        borderRadius: 2,
        borderWidth: 2,
        borderColor: '#000',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxButtonSelected: {
        borderColor: 'green',
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxButtonInner: {
        fontSize: 14,
        color: 'green',
        fontWeight: 'bold',
    },
    checkboxButtonLabel: {
        marginLeft: 10,
        fontSize: 16,
    },
    errorBorder: {
        borderColor: 'red',
        borderStyle: 'dotted',
    },
});

export default CustomCheckboxButton;