import React from 'react';
import { Text, View } from 'react-native';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { gradients } from '../theme/colors';

/**
 * Renders text filled with the brand gradient (used for card titles like
 * "Summary" and "The Disgusting Secret of the Mongols").
 *
 * MaskedView paints the gradient and uses the text as a cut-out mask.
 */
export default function GradientText({ children, style, colors: colorsProp }) {
  const gradColors = colorsProp || gradients.brandHorizontal;
  return (
    <MaskedView
      maskElement={
        <View style={{ backgroundColor: 'transparent' }}>
          <Text style={[style, { backgroundColor: 'transparent' }]}>{children}</Text>
        </View>
      }
    >
      <LinearGradient
        colors={gradColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        {/* Invisible text reserves the correct size for the gradient fill */}
        <Text style={[style, { opacity: 0 }]}>{children}</Text>
      </LinearGradient>
    </MaskedView>
  );
}
