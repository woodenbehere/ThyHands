/* A passage for each night, in two Bibles */
/* One passage a night, in turn. Each has the Douay-Rheims and the World English Bible
   (the Psalms are numbered differently in the two Bibles). */
const SCRIPTURE = [
  {
    theme: 'Into thy hands',
    dr: {
      ref: 'Psalm 30:6',
      text: 'Into thy hands I commend my spirit: thou hast redeemed me, O Lord, the God of truth.',
    },
    web: { ref: 'Psalm 31:5', text: 'Into your hand I commend my spirit. You redeem me, Yahweh, God of truth.' },
  },
  {
    theme: 'Sleep in peace',
    dr: {
      ref: 'Psalm 4:9-10',
      text: 'In peace in the selfsame I will sleep, and I will rest: For thou, O Lord, singularly hast settled me in hope.',
    },
    web: {
      ref: 'Psalm 4:8',
      text: 'In peace I will both lay myself down and sleep, for you, Yahweh alone, make me live in safety.',
    },
  },
  {
    theme: 'Prayer like incense',
    dr: {
      ref: 'Psalm 140:2',
      text: 'Let my prayer be directed as incense in thy sight; the lifting up of my hands, as evening sacrifice.',
    },
    web: {
      ref: 'Psalm 141:2',
      text: 'Let my prayer be set before you like incense; the lifting up of my hands like the evening sacrifice.',
    },
  },
  {
    theme: 'Come to me and rest',
    dr: {
      ref: 'Matthew 11:28-30',
      text: 'Come to me, all you that labour, and are burdened, and I will refresh you. Take up my yoke upon you, and learn of me, because I am meek, and humble of heart: and you shall find rest to your souls. For my yoke is sweet and my burden light.',
    },
    web: {
      ref: 'Matthew 11:28-30',
      text: '“Come to me, all you who labor and are heavily burdened, and I will give you rest. Take my yoke upon you, and learn from me, for I am gentle and humble in heart; and you will find rest for your souls. For my yoke is easy, and my burden is light.”',
    },
  },
  {
    theme: 'Under His wings',
    dr: {
      ref: 'Psalm 90:4-5',
      text: 'He will overshadow thee with his shoulders: and under his wings thou shalt trust. His truth shall compass thee with a shield: thou shalt not be afraid of the terror of the night.',
    },
    web: {
      ref: 'Psalm 91:4-5',
      text: 'He will cover you with his feathers. Under his wings you will take refuge. His faithfulness is your shield and rampart. You shall not be afraid of the terror by night, nor of the arrow that flies by day…',
    },
  },
  {
    theme: 'He does not slumber',
    dr: {
      ref: 'Psalm 120:3-4',
      text: 'May he not suffer thy foot to be moved: neither let him slumber that keepeth thee. Behold he shall neither slumber nor sleep, that keepeth Israel.',
    },
    web: {
      ref: 'Psalm 121:3-4',
      text: 'He will not allow your foot to be moved. He who keeps you will not slumber. Behold, he who keeps Israel will neither slumber nor sleep.',
    },
  },
  {
    theme: 'Mercies new each morning',
    dr: {
      ref: 'Lamentations 3:22-23',
      text: 'The mercies of the Lord that we are not consumed: because his commiserations have not failed. They are new every morning, great is thy faithfulness.',
    },
    web: {
      ref: 'Lamentations 3:22-23',
      text: 'It is because of Yahweh’s loving kindnesses that we are not consumed, because his compassion doesn’t fail. They are new every morning. Great is your faithfulness.',
    },
  },
  {
    theme: 'Cast your care on Him',
    dr: { ref: '1 Peter 5:7', text: 'Casting all your care upon him, for he hath care of you.' },
    web: { ref: '1 Peter 5:7', text: 'casting all your worries on him, because he cares for you.' },
  },
  {
    theme: 'The peace of God',
    dr: {
      ref: 'Philippians 4:6-7',
      text: 'Be nothing solicitous; but in every thing, by prayer and supplication, with thanksgiving, let your petitions be made known to God. And the peace of God, which surpasseth all understanding, keep your hearts and minds in Christ Jesus.',
    },
    web: {
      ref: 'Philippians 4:6-7',
      text: 'In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God. And the peace of God, which surpasses all understanding, will guard your hearts and your thoughts in Christ Jesus.',
    },
  },
  {
    theme: 'He is faithful to forgive',
    dr: {
      ref: '1 John 1:9',
      text: 'If we confess our sins, he is faithful and just, to forgive us our sins, and to cleanse us from all iniquity.',
    },
    web: {
      ref: '1 John 1:9',
      text: 'If we confess our sins, he is faithful and righteous to forgive us the sins, and to cleanse us from all unrighteousness.',
    },
  },
  {
    theme: 'Darkness is not dark to You',
    dr: {
      ref: 'Psalm 138:11-12',
      text: 'And I said: Perhaps darkness shall cover me: and night shall be my light in my pleasures. But darkness shall not be dark to thee, and night shall be light as day: the darkness thereof, and the light thereof are alike to thee.',
    },
    web: {
      ref: 'Psalm 139:11-12',
      text: 'If I say, “Surely the darkness will overwhelm me. The light around me will be night,” even the darkness doesn’t hide from you, but the night shines as the day. The darkness is like light to you.',
    },
  },
  {
    theme: 'Now let Your servant go in peace',
    dr: {
      ref: 'Luke 2:29-32',
      text: 'Now thou dost dismiss thy servant, O Lord, according to thy word in peace; Because my eyes have seen thy salvation, Which thou hast prepared before the face of all peoples: A light to the revelation of the Gentiles, and the glory of thy people Israel.',
    },
    web: {
      ref: 'Luke 2:29-32',
      text: '“Now you are releasing your servant, Master, according to your word, in peace; for my eyes have seen your salvation, which you have prepared before the face of all peoples; a light for revelation to the nations, and the glory of your people Israel.”',
    },
  },
  {
    theme: 'I remember You on my bed',
    dr: {
      ref: 'Psalm 62:7-8',
      text: 'If I have remembered thee upon my bed, I will meditate on thee in the morning: Because thou hast been my helper. And I will rejoice under the covert of thy wings.',
    },
    web: {
      ref: 'Psalm 63:6-7',
      text: 'when I remember you on my bed, and think about you in the night watches. For you have been my help. I will rejoice in the shadow of your wings.',
    },
  },
  {
    theme: 'Your sleep shall be sweet',
    dr: {
      ref: 'Proverbs 3:24',
      text: 'If thou sleep, thou shalt not fear: thou shalt rest, and thy sleep shall be sweet.',
    },
    web: {
      ref: 'Proverbs 3:24',
      text: 'When you lie down, you will not be afraid. Yes, you will lie down, and your sleep will be sweet.',
    },
  },
  {
    theme: 'Stay with us, Lord',
    dr: {
      ref: 'Luke 24:29',
      text: 'But they constrained him; saying: Stay with us, because it is towards evening, and the day is now far spent. And he went in with them.',
    },
    web: {
      ref: 'Luke 24:29',
      text: 'They urged him, saying, “Stay with us, for it is almost evening, and the day is almost over.” He went in to stay with them.',
    },
  },
  {
    theme: 'As far as east from west',
    dr: {
      ref: 'Psalm 102:10-12',
      text: 'He hath not dealt with us according to our sins: nor rewarded us according to our iniquities. For according to the height of the heaven above the earth: he hath strengthened his mercy towards them that fear him. As far as the east is from the west, so far hath he removed our iniquities from us.',
    },
    web: {
      ref: 'Psalm 103:10-12',
      text: 'He has not dealt with us according to our sins, nor repaid us for our iniquities. For as the heavens are high above the earth, so great is his loving kindness toward those who fear him. As far as the east is from the west, so far has he removed our transgressions from us.',
    },
  },
  {
    theme: 'Be still',
    dr: {
      ref: 'Psalm 45:11',
      text: 'Be still and see that I am God; I will be exalted among the nations, and I will be exalted in the earth.',
    },
    web: {
      ref: 'Psalm 46:10',
      text: '“Be still, and know that I am God. I will be exalted among the nations. I will be exalted in the earth.”',
    },
  },
  {
    theme: 'Enough for the day',
    dr: {
      ref: 'Matthew 6:34',
      text: 'Be not therefore solicitous for to morrow; for the morrow will be solicitous for itself. Sufficient for the day is the evil thereof.',
    },
    web: {
      ref: 'Matthew 6:34',
      text: 'Therefore don’t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day’s own evil is sufficient.',
    },
  },
  {
    theme: 'A song in the night',
    dr: {
      ref: 'Psalm 41:9',
      text: 'In the daytime the Lord hath commanded his mercy; and a canticle to him in the night. With me is prayer to the God of my life.',
    },
    web: {
      ref: 'Psalm 42:8',
      text: 'Yahweh will command his loving kindness in the daytime. In the night his song shall be with me: a prayer to the God of my life.',
    },
  },
  {
    theme: 'Upon your bed',
    dr: {
      ref: 'Psalm 4:5',
      text: 'Be angry, and sin not: the things you say in your hearts, be sorry for them upon your beds.',
    },
    web: { ref: 'Psalm 4:4', text: 'Stand in awe, and don’t sin. Search your own heart on your bed, and be still.' },
  },
  {
    theme: 'Joy in the morning',
    dr: {
      ref: 'Psalm 29:6',
      text: 'For wrath is in his indignation; and life in his good will. In the evening weeping shall have place, and in the morning gladness.',
    },
    web: {
      ref: 'Psalm 30:5',
      text: 'For his anger is but for a moment. His favor is for a lifetime. Weeping may stay for the night, but joy comes in the morning.',
    },
  },
  {
    theme: 'Peace I leave with you',
    dr: {
      ref: 'John 14:27',
      text: 'Peace I leave with you, my peace I give unto you: not as the world giveth, do I give unto you. Let not your heart be troubled, nor let it be afraid.',
    },
    web: {
      ref: 'John 14:27',
      text: 'Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don’t let your heart be troubled, neither let it be fearful.',
    },
  },
  {
    theme: 'My soul waits',
    dr: {
      ref: 'Psalm 129:5-6',
      text: 'My soul hath hoped in the Lord. From the morning watch even until night, let Israel hope in the Lord.',
    },
    web: {
      ref: 'Psalm 130:5-6',
      text: 'I wait for Yahweh. My soul waits. I hope in his word. My soul longs for the Lord more than watchmen long for the morning, more than watchmen for the morning.',
    },
  },
  {
    theme: 'Bless the Lord by night',
    dr: {
      ref: 'Psalm 133:1-2',
      text: 'Behold now bless ye the Lord, all ye servants of the Lord: Who stand in the house of the Lord, in the courts of the house of our God. In the nights lift up your hands to the holy places, and bless ye the Lord.',
    },
    web: {
      ref: 'Psalm 134:1-2',
      text: 'Look! Praise Yahweh, all you servants of Yahweh, who stand by night in Yahweh’s house! Lift up your hands in the sanctuary. Praise Yahweh!',
    },
  },
  {
    theme: 'All things work for good',
    dr: {
      ref: 'Romans 8:28',
      text: 'And we know that to them that love God, all things work together unto good, to such as, according to his purpose, are called to be saints.',
    },
    web: {
      ref: 'Romans 8:28',
      text: 'We know that all things work together for good for those who love God, for those who are called according to his purpose.',
    },
  },
  {
    theme: 'The Lord is my shepherd',
    dr: {
      ref: 'Psalm 22:1-4',
      text: "The Lord ruleth me: and I shall want nothing. He hath set me in a place of pasture. He hath brought me up, on the water of refreshment: He hath converted my soul. He hath led me on the paths of justice, for his own name's sake. For though I should walk in the midst of the shadow of death, I will fear no evils, for thou art with me. Thy rod and thy staff, they have comforted me.",
    },
    web: {
      ref: 'Psalm 23:1-4',
      text: 'Yahweh is my shepherd: I shall lack nothing. He makes me lie down in green pastures. He leads me beside still waters. He restores my soul. He guides me in the paths of righteousness for his name’s sake. Even though I walk through the valley of the shadow of death, I will fear no evil, for you are with me. Your rod and your staff, they comfort me.',
    },
  },
  {
    theme: 'Faithful in little',
    dr: {
      ref: 'Luke 16:10',
      text: 'He that is faithful in that which is least, is faithful also in that which is greater: and he that is unjust in that which is little, is unjust also in that which is greater.',
    },
    web: {
      ref: 'Luke 16:10',
      text: 'He who is faithful in a very little is faithful also in much. He who is dishonest in a very little is also dishonest in much.',
    },
  },
  {
    theme: 'Before the sun goes down',
    dr: {
      ref: 'Ephesians 4:26-27',
      text: 'Be angry, and sin not. Let not the sun go down upon your anger. Give not place to the devil.',
    },
    web: {
      ref: 'Ephesians 4:26-27',
      text: '“Be angry, and don’t sin.” Don’t let the sun go down on your wrath, and don’t give place to the devil.',
    },
  },
  {
    theme: 'A clean heart',
    dr: { ref: 'Psalm 50:12', text: 'Create a clean heart in me, O God: and renew a right spirit within my bowels.' },
    web: { ref: 'Psalm 51:10', text: 'Create in me a clean heart, O God. Renew a right spirit within me.' },
  },
  {
    theme: 'Search our ways',
    dr: {
      ref: 'Lamentations 3:40-41',
      text: 'Let us search our ways, and seek, and return to the Lord. Let us lift up our hearts with our hands to the Lord in the heavens.',
    },
    web: {
      ref: 'Lamentations 3:40-41',
      text: 'Let us search and try our ways, and turn again to Yahweh. Let’s lift up our heart with our hands to God in the heavens.',
    },
  },
  {
    theme: 'Search me, O God',
    dr: {
      ref: 'Psalm 138:23-24',
      text: 'Prove me, O God, and know my heart: examine me, and know my paths. And see if there be in me the way of iniquity: and lead me in the eternal way.',
    },
    web: {
      ref: 'Psalm 139:23-24',
      text: 'Search me, God, and know my heart. Try me, and know my thoughts. See if there is any wicked way in me, and lead me in the everlasting way.',
    },
  },
];
