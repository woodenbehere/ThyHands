/* The 25 achievements */
/* =====================================================================
   Achievements
   ===================================================================== */
const B = (id, name, hint, icon, label) => ({ id, name, hint, icon, label });
const BADGES = [
  B('first', 'First Night', 'Pray your first night prayers', 'moon'),
  B('streak3', '3 Nights in a Row', 'Pray 3 nights in a row', 'flame', '3'),
  B('streak7', '7 Nights in a Row', 'Pray 7 nights in a row', 'flame', '7'),
  B('streak14', '14 Nights in a Row', 'Pray 14 nights in a row', 'flame', '14'),
  B('streak30', '30 Nights in a Row', 'Pray 30 nights in a row', 'flame', '30'),
  B('streak40', 'Forty Nights', 'Pray 40 nights in a row', 'flame', '40'),
  B('streak100', '100 in a Row', 'Pray 100 nights in a row', 'flame', '100'),
  B('streak365', 'A Year of Nights', 'Pray 365 nights in a row', 'flame', '365'),
  B('total10', '10 Nights', 'Pray on 10 nights in all', 'moonN', '10'),
  B('total50', '50 Nights', 'Pray on 50 nights in all', 'moonN', '50'),
  B('total100', '100 Nights', 'Pray on 100 nights in all', 'moonN', '100'),
  B('total365', '365 Nights', 'Pray on 365 nights in all', 'moonN', '365'),
  B('week', 'A Full Week', 'Pray every night of one week, Sunday to Saturday', 'week'),
  B('month', 'A Full Month', 'Pray every night of one calendar month', 'month'),
  B('sundays', 'Four Sundays', 'Pray on four Sunday nights in a row', 'cross', '4'),
  B('thanks1', 'First Thanks', 'Thank God for a gift from your day', 'heart'),
  B('thanks100', 'A Grateful Heart', 'Thank God for 100 gifts in all', 'heart', '100'),
  B('examen1', 'First Look Back', 'Look back on your day for the first time', 'quill'),
  B('examen30', '30 Looks Back', 'Look back on your day on 30 different days', 'stars', '30'),
  B('kept1', 'Kept My Word', 'Keep a resolution you made the night before', 'check'),
  B('kept30', 'Faithful in Little', 'Keep 30 resolutions in all', 'check', '30'),
  B(
    'bible',
    'Both Bibles',
    'Finish your prayers once with the Douay-Rheims and once with the World English Bible',
    'book'
  ),
  B(
    'morningEvening',
    'Morning and Evening',
    'Pray On My Knees in the morning and Into Thy Hands that night',
    'sunmoon'
  ),
  B('allSouls', 'All Souls', 'Pray on the night of All Souls’ Day, November 2', 'candle'),
  B('silentNight', 'Silent Night', 'Pray on Christmas Eve, December 24', 'bethlehem'),
];
