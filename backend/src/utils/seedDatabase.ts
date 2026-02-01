import { User } from '../models/User';
import { Video } from '../models/Video';
import { Music } from '../models/Music';
import { connectDB } from '../config/database';
import dotenv from 'dotenv';

dotenv.config();

const seedDatabase = async () => {
    try {
        await connectDB();
        console.log('🌱 Starting database seeding...');

        // Clear existing data
        await User.deleteMany({});
        await Video.deleteMany({});
        await Music.deleteMany({});
        console.log('✅ Cleared existing data');

        // Create users
        const users = await User.create([
            {
                username: 'admin',
                email: 'admin@mediademo.com',
                password: 'Admin@123',
                role: 'admin',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
                bio: '系统管理员'
            },
            {
                username: 'user1',
                email: 'user1@mediademo.com',
                password: 'User@123',
                role: 'user',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
                bio: '热爱分享的普通用户'
            },
            {
                username: 'user2',
                email: 'user2@mediademo.com',
                password: 'User@123',
                role: 'user',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2',
                bio: '视频创作爱好者'
            },
            {
                username: 'creator',
                email: 'creator@mediademo.com',
                password: 'Creator@123',
                role: 'user',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=creator',
                bio: '全职内容创作者，专注于优质视频和音乐分享'
            }
        ]);

        console.log('✅ Created users:', users.map((u: any) => u.username));

        // Create sample videos
        const videos = await Video.create([
            {
                title: '【编程教学】JavaScript从入门到精通',
                description: '零基础学习JavaScript，包含ES6+新特性详解',
                url: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
                thumbnail: 'https://picsum.photos/seed/video1/640/360',
                uploader: users[3]._id,
                duration: 3600,
                views: 12500,
                likes: [users[0]._id, users[1]._id, users[2]._id]
            },
            {
                title: '【风景摄影】延时摄影@北极光',
                description: '在挪威拍摄的美丽极光，绝美震撼',
                url: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_2mb.mp4',
                thumbnail: 'https://picsum.photos/seed/video2/640/360',
                uploader: users[2]._id,
                duration: 240,
                views: 45600,
                likes: [users[0]._id, users[1]._id]
            },
            {
                title: '【游戏实况】原神最新版本攻略',
                description: '新角色试玩与深渊12层满星攻略',
                url: 'https://sample-videos.com/video123/mp4/480/big_buck_bunny_480p_1mb.mp4',
                thumbnail: 'https://picsum.photos/seed/video3/640/360',
                uploader: users[1]._id,
                duration: 1800,
                views: 8900,
                likes: [users[3]._id]
            },
            {
                title: '【美食制作】正宗重庆火锅教程',
                description: '手把手教你在家做最地道的重庆火锅底料',
                url: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_5mb.mp4',
                thumbnail: 'https://picsum.photos/seed/video4/640/360',
                uploader: users[3]._id,
                duration: 900,
                views: 23400,
                likes: [users[0]._id, users[2]._id]
            }
        ]);

        console.log('✅ Created videos:', videos.length);

        // Create sample music
        const music = await Music.create([
            {
                title: '星辰大海',
                artist: '黄霄云',
                album: '单曲',
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
                cover: 'https://picsum.photos/seed/music1/400/400',
                uploader: users[3]._id,
                duration: 245,
                plays: 156000,
                likes: [users[0]._id, users[1]._id, users[2]._id]
            },
            {
                title: '起风了',
                artist: '买辣椒也用券',
                album: '翻唱专辑',
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
                cover: 'https://picsum.photos/seed/music2/400/400',
                uploader: users[2]._id,
                duration: 325,
                plays: 892000,
                likes: [users[0]._id, users[1]._id]
            },
            {
                title: '海底',
                artist: '一支榴莲',
                album: '流行精选',
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
                cover: 'https://picsum.photos/seed/music3/400/400',
                uploader: users[3]._id,
                duration: 198,
                plays: 445000,
                likes: [users[1]._id, users[2]._id]
            },
            {
                title: 'Summer Vibe',
                artist: 'Walk off the Earth',
                album: 'Summer Collection',
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
                cover: 'https://picsum.photos/seed/music4/400/400',
                uploader: users[1]._id,
                duration: 210,
                plays: 234000,
                likes: [users[0]._id, users[3]._id]
            },
            {
                title: '孤勇者',
                artist: '陈奕迅',
                album: '热门单曲',
                url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
                cover: 'https://picsum.photos/seed/music5/400/400',
                uploader: users[3]._id,
                duration: 274,
                plays: 1250000,
                likes: [users[0]._id, users[1]._id, users[2]._id]
            }
        ]);

        console.log('✅ Created music:', music.length);

        console.log('\n🎉 Database seeding completed!');
        console.log('\n📝 Test Users:');
        console.log('  Admin: admin@mediademo.com / Admin@123');
        console.log('  User1: user1@mediademo.com / User@123');
        console.log('  User2: user2@mediademo.com / User@123');
        console.log('  Creator: creator@mediademo.com / Creator@123');

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
};

seedDatabase();
