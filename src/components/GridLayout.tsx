
import React from 'react';
import {
    FlatList,
    FlatListProps,
    View,
    StyleSheet,
} from 'react-native';

interface GridLayoutProps<T> {
    data: T[];
    renderItem: (item: T, index: number) => React.ReactElement;
    keyExtractor: (item: T, index: number) => string;
    columns?: number;
    gap?: number;
}

function GridLayout<T>({
    data,
    renderItem,
    keyExtractor,
    columns = 2,
    gap = 12,
}: GridLayoutProps<T>) {
    return (
        <FlatList
            data={data}
            numColumns={columns}
            key={columns}
            keyExtractor={keyExtractor}
            contentContainerStyle={styles.container}
            columnWrapperStyle={
                columns > 1
                    ? { gap }
                    : undefined
            }
            renderItem={({ item, index }) => (
                <View style={{ flex: 1 }}>
                    {renderItem(item, index)}
                </View>
            )}
            ItemSeparatorComponent={() => (
                <View style={{ height: gap }} />
            )}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
    },
});

export default GridLayout;
