import React, { PropsWithChildren } from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import Skeleton from './Skeleton';

interface SkeletonBookCardProps extends PropsWithChildren {
    isLoading?: boolean;
}

const SkeletonBookCard: React.FC<SkeletonBookCardProps> = ({
    isLoading,
    children,
}) => {
    if (!isLoading) {
        return <>{children}</>;
    }

    return (
        <View style={styles.cardContainer}>
            <View style={styles.imageWrapper}>
                <Skeleton width="100%" height="100%" borderRadius={8} />
                <View style={styles.titleContainer}>
                    <Skeleton width="80%" height={16} borderRadius={4} />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        flex: 1,
        margin: 10,
        alignItems: 'center',
    },
    imageWrapper: {
        width: '100%',
        aspectRatio: 0.66,
        borderRadius: 8,
        overflow: 'hidden',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 5,
            },
            android: {
                elevation: 10,
            },
        }),
    },
    titleContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        padding: 8,
        alignItems: 'center',
    },
});

export default SkeletonBookCard;
