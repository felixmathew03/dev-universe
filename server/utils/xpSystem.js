const calculateLevel = (xp) => {

    if (xp >= 1000) return 5;
  
    if (xp >= 500) return 4;
  
    if (xp >= 250) return 3;
  
    if (xp >= 100) return 2;
  
    return 1;
  };
  
  
  const assignBadges = (user) => {
  
    const badges = [];
  
    if (user.xp >= 100) {
      badges.push("Beginner Grinder");
    }
  
    if (user.xp >= 300) {
      badges.push("Consistency Master");
    }
  
    if (user.xp >= 700) {
      badges.push("Developer Beast");
    }
  
    if (user.xp >= 1000) {
      badges.push("Legendary Developer");
    }
  
    return badges;
  };
  
  
  module.exports = {
    calculateLevel,
    assignBadges,
  };