// A single source for all posts (visits and events)
const allPosts = [
    {
        id: '1',
        type: 'visit',
        title: 'Little Mushroom Farm Visit',
        content1: 'The first field trip planned by our business, we went to visit a mushroom production facility called "Little Farm".This mushroom production facility is located in the Dambawinna area. The mushroom production facility is managed by Mrs. "Manoja Prasanthi Marasinghe" and only 4 employees work under her.However, although she did not have a large amount of space to run the business, Mrs. Manoja had managed the place very neatly with the amount of space she had.There we were able to see how mushrooms are produced step by step. ',
        content2: 'What impressed all of us was how the mushroom seeds grew well in that medium and how the mushrooms grew very successfully. Here we were able to gain a lot of experience and many valuable facts for our future work. We were also able to learn many things that we did not know. We were able to learn how to prepare the medium for mushroom cultivation, how to plant the seeds, how to maintain the mushrooms, and how to harvest them. We were also able to learn about the challenges faced in mushroom cultivation and how to overcome them. Overall, it was a very informative and valuable visit that will help us in our future endeavors in the mushroom business.',
        name1: 'Rashmi Chathurya',
        name2: 'Vidusha Nisal',
        name3: 'Kavishka & Vidusha Nisal',
        date: '2025-09-05',
        category: 'Visit 01',
        image1: 'https://scontent.fcmb3-2.fna.fbcdn.net/v/t39.30808-6/544673949_122106324656994724_6570784130833295044_n.jpg?stp=dst-jpg_s960x960_tt6&_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHiKe62da14DAYLhNlQMWn6UIE2BxjatqdQgTYHGNq2p10xBao5D8EKifaKHuacLAcGa3BBWJ1SXyZiIKDA9UsW&_nc_ohc=m8gz8LaQ4RAQ7kNvwHrJ6tf&_nc_oc=Admpo1Q577Q1Ag1kqJTounrbCw_QuoeH3zWjaCk7BcSSbDxLf0YegkNgpnj5uUbPrn5Z304pCdXk3B19ikjCmstr&_nc_zt=23&_nc_ht=scontent.fcmb3-2.fna&_nc_gid=l1mFMTLl2E8yuzocKRdGwA&oh=00_AfZJOcjQLKeUHMMFCcS_bbzhAsZVXvilKg_Aj0qssC7n8w&oe=68DB3783',
        image2: 'https://scontent.fcmb11-1.fna.fbcdn.net/v/t39.30808-6/542931139_122103212900994724_6985795909479439699_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=cc71e4&_nc_eui2=AeFyRx0JDT6BExqfBxsa3HFjo1008EeCfj2jXTTwR4J-PaVfIUDhleVDVtg7pEnuqqM83MxN7UWf7xaMukBlsLIw&_nc_ohc=ubQB-PzJEbIQ7kNvwFBnqrs&_nc_oc=Adl65yoZtUwDKW9nDOaVdWVnDWiBiUBQAY-ynZFOS06TOG-3SDhqZVwxabs_mMUbBhytcafuvuoRBNCXZFi4l2RO&_nc_zt=23&_nc_ht=scontent.fcmb11-1.fna&_nc_gid=PLK5-K1VX-JovzPI0Ow1EA&oh=00_AfYK2T1EfYPteDxvOSrYRv2k0lMSQMquzQHZR6zg0ivAQg&oe=68E095B1',
        image3: 'https://scontent.fcmb11-1.fna.fbcdn.net/v/t39.30808-6/544817452_122106414788994724_7401260726655534000_n.jpg?_nc_cat=103&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFdjQCtlsefckyCwVGcz2tLFTs7mqkmsUAVOzuaqSaxQDxuU6JL8QKKtRgRZxaix4UmAgWD4FP9SjeLzc5CCNNR&_nc_ohc=ylRIcL-VV-wQ7kNvwHqUsHP&_nc_oc=AdnuuIm55p-MJM3yZRN2tfA6CNYgaJa8LWOqW8rkaTQ4W544Ue3TWcngcojFA7_Eup-lykR4A8GsKT6IHn-AxNag&_nc_zt=23&_nc_ht=scontent.fcmb11-1.fna&_nc_gid=2u6k0gddvRIowS1JmTo1uQ&oh=00_AfYeypXeoM-ge4zqIIP1aiQumeiFnb6w7syZEts9Fc2bGQ&oe=68E082F6',
        image4: 'https://scontent.fcmb11-2.fna.fbcdn.net/v/t39.30808-6/544832164_122106414290994724_1286887169795365842_n.jpg?_nc_cat=101&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFsOoGOvVxpnxKEcqx91dNjl8zuVurbeJmXzO5W6tt4mScGlLX-TCn3Zus8i3OAl-LebyNdr4a06Y3dk63LBC7Q&_nc_ohc=Yw8-GK4eEBoQ7kNvwHXfzDB&_nc_oc=AdnDQ8fWs4Ezh3VcWkrSl8M9Q3u-TjgPl_ohWTMaqQCRwk3nrVsY7cBlX0IWp48kiXKFui6CWT7VYn6ycbqmamtt&_nc_zt=23&_nc_ht=scontent.fcmb11-2.fna&_nc_gid=cpD737T0D7GTzLDHZEfMZw&oh=00_AfZ_nFBDm14HH8THAXYWhIe_NAuZX4OQQZglqVCXSmXIhA&oe=68E09AB3',
        image5: 'https://scontent.fcmb11-1.fna.fbcdn.net/v/t39.30808-6/545424094_122106414884994724_4882680102050969150_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFX_8WiI1E74rtOy4ZKKINu_ZIgrhvg5CX9kiCuG-DkJUG5rP46QHBzWnjR7vBhTjrJIlDlZmseGyMeHMqqTAUj&_nc_ohc=xRx9JruGam0Q7kNvwGT0_Km&_nc_oc=AdkUTpIqIIEc1Z__BmnRlePeBCD72ryMa0kKTOJl3vNIkgEtL476VMjMxXahBk4N5vWgi84QYIc6g4Cd1gyNStmM&_nc_zt=23&_nc_ht=scontent.fcmb11-1.fna&_nc_gid=ih1gStGYJjRuk0DZ2FmvGQ&oh=00_AfYcvB89VCC7FI7eLNDdNvCl07AJdfXYuHAcneVdfo0tjA&oe=68E0837B',
        comments: []
    },
    
];
allPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
