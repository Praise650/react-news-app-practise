import { View, Image, StyleSheet } from 'react-native';

interface CarouselLayoutProps<T> {
    data: T[];
    renderItem?: (item: T, index: number) => React.ReactElement;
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
    return (
        <View>
            <View>
                {data.map((item, index) => (
                    <View key={keyExtractor(item, index)}>
                        renderItem(item, index)
                        {/* {renderItem ? (
                            renderItem(item, index)
                        ) : (
                            <Image
                                style={styles.heroImage}
                                source={require('../../../../assets/hero.jpg')}
                            />
                        )} */}
                    </View>
                ))}
            </View>

            {showDots && data.length > 0 && (
                <View style={styles.dotsContainer}>
                    {data.map((item, index) => (
                        <View
                            key={keyExtractor(item, index)}
                            style={[
                                styles.dot,
                                {
                                    backgroundColor: dotsColor,
                                    width: dotsWidth,
                                    marginRight:
                                        index < data.length - 1 ? dotsGap : 0,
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
    heroImage: {
        width: '100%',
        height: 200,
        marginBottom: 16,
    },
    dotsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
    },
    dot: {
        height: 4,
        borderRadius: 4,
    },
});