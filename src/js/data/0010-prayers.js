/* The night prayers, word for word */
/* =====================================================================
   ✎  EDIT PRAYERS HERE
   The Sign of the Cross, Act of Contrition, Our Father, Hail Mary,
   Glory Be, Hail Holy Queen, Guardian Angel prayer, the night prayer of
   St. Augustine and the Night Prayer (Compline) lines are the traditional texts. Scripture is verbatim from
   the Douay-Rheims (1899 American Edition) and the World English Bible,
   both public domain. The Evening Prayer, the Prayer for Light and the
   Closing Prayer are written for this app: change any line you like.
   Each prayer is a list of lines: [who, text]
     "all" = a line you pray      "rub" = small gray note
     "v"   = versicle (℣)         "r"   = response (℟)
   ===================================================================== */
const PRAYERS = {
  signOfCross: [
    ['rub', 'Kneel or sit quietly, and make the Sign of the Cross.'],
    ['all', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.'],
  ],
  evening: [
    ['all', 'Lord God, the day is ending, and I come back to You.'],
    [
      'all',
      'Thank You for every hour of it: for the good You gave me, and for the hard things You carried me through.',
    ],
    ['all', 'Quiet my mind and still my heart, so that I can rest in You tonight. Amen.'],
  ],
  thanksRubric: 'Name up to three gifts from today, large or small, and thank God for each one.',
  light: [
    ['all', 'Come, Holy Spirit. Show me this day as You see it.'],
    ['all', 'Help me to see where You were with me, where I loved well, and where I turned away from You.'],
    [
      'all',
      'Let me look back honestly and without fear, because Your mercy is greater than anything I did wrong. Amen.',
    ],
  ],
  reviewRubric:
    'Walk back through the day from the moment you woke: the people you met, the work you did, the words you said. Notice where God was near, and where you fell short.',
  contrition: [
    [
      'all',
      'O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, who art all good and deserving of all my love.',
    ],
    [
      'all',
      'I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasion of sin. Amen.',
    ],
  ],
  resolveRubric: 'Ask God for the grace to do one thing better tomorrow.',
  ourFather: [
    [
      'all',
      'Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven.',
    ],
    [
      'all',
      'Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.',
    ],
  ],
  hailMary: [
    [
      'all',
      'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus.',
    ],
    ['all', 'Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.'],
  ],
  gloryBe: [
    ['all', 'Glory be to the Father, and to the Son, and to the Holy Spirit.'],
    ['all', 'As it was in the beginning, is now, and ever shall be, world without end. Amen.'],
  ],
  intoThyHands: [
    ['v', 'Into thy hands, O Lord, I commend my spirit.'],
    ['r', 'Into thy hands, O Lord, I commend my spirit.'],
    ['v', 'Thou hast redeemed us, O Lord, God of truth.'],
    ['r', 'I commend my spirit.'],
    ['v', 'Glory be to the Father, and to the Son, and to the Holy Spirit.'],
    ['r', 'Into thy hands, O Lord, I commend my spirit.'],
    ['v', 'Keep us, O Lord, as the apple of thine eye.'],
    ['r', 'Protect us under the shadow of thy wings.'],
    [
      'all',
      'Save us, O Lord, while waking, and guard us while sleeping; that awake we may watch with Christ, and asleep we may rest in peace.',
    ],
  ],
  visit: [
    [
      'all',
      'Visit, we beseech Thee, O Lord, this dwelling, and drive far from it all snares of the enemy. Let Thy holy angels dwell herein to preserve us in peace, and let Thy blessing be upon us always. Through Jesus Christ our Lord. Amen.',
    ],
  ],
  augustine: [
    [
      'all',
      'Watch Thou, dear Lord, with those who wake, or watch, or weep tonight, and give Thine angels charge over those who sleep.',
    ],
    [
      'all',
      'Tend Thy sick ones, O Lord Christ. Rest Thy weary ones. Bless Thy dying ones. Soothe Thy suffering ones. Pity Thine afflicted ones. Shield Thy joyous ones. And all for Thy love’s sake. Amen.',
    ],
  ],
  angel: [
    [
      'all',
      'Angel of God, my guardian dear, to whom God’s love commits me here, ever this night be at my side, to light and guard, to rule and guide. Amen.',
    ],
  ],
  hailHolyQueen: [
    [
      'all',
      'Hail, holy Queen, Mother of mercy, our life, our sweetness and our hope. To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this valley of tears.',
    ],
    [
      'all',
      'Turn then, most gracious advocate, thine eyes of mercy toward us; and after this our exile show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary.',
    ],
    ['v', 'Pray for us, O holy Mother of God.'],
    ['r', 'That we may be made worthy of the promises of Christ.'],
  ],
  closing: [
    ['all', 'Lord, into Your hands I give this day and all that was in it, what I did well and what I did badly.'],
    ['all', 'Watch over my wife, my children, and all whom I love while we sleep.'],
    ['all', 'Give me rest tonight, and wake me tomorrow ready to serve You. Amen.'],
    ['all', 'May the almighty Lord grant us a quiet night and a perfect end. Amen.'],
    ['rub', 'Make the Sign of the Cross.'],
    ['all', 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.'],
  ],
};
