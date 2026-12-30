import { useState } from 'react';
import { View, FlatList, StyleSheet, useWindowDimensions } from 'react-native';

interface CarouselLayoutProps<T> {
    data: T[];
    renderItem: (item: T, index: number) => React.ReactElement;
    keyExtractor: (item: T, index: number) => string;
    dotsGap?: number;
    showDots?: boolean;
    dotsColor?: string;
    dotsWidth?: number;
}

export default function CarouselLayout<T>({
    data,
    renderItem,
    keyExtractor,
    dotsGap = 12,
    showDots = false,
    dotsColor = '#000',
    dotsWidth = 8,
}: CarouselLayoutProps<T>) {
    const { width } = useWindowDimensions();
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <View>
            <FlatList
                data={data}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                keyExtractor={keyExtractor}
                renderItem={({ item, index }) => (
                    <View style={{ width }}>{renderItem(item, index)}</View>
                )}
                onMomentumScrollEnd={(e) =>
                    setActiveIndex(Math.round(e.nativeEvent.contentOffset.x / width))
                }
            />

            {showDots && data.length > 0 && (
                <View style={[styles.dotsContainer, { gap: dotsGap }]}>
                    {data.map((item, index) => (
                        <View
                            key={keyExtractor(item, index)}
                            style={[
                                styles.dot,
                                {
                                    width: dotsWidth,
                                    backgroundColor: dotsColor,
                                    opacity: index === activeIndex ? 1 : 0.25,
                                },
                            ]}
                        />
                    ))}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 4,
    },
    dot: {
        height: 4,
        borderRadius: 4,
    },
});