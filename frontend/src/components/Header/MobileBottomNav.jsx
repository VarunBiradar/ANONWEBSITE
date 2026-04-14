import React from 'react';
import IonIcon from '../IonIcon';

const MobileBottomNav = () => {
  return (
    <div className="mobile-bottom-navigation">

      <button className="action-btn" data-mobile-menu-open-btn>
        <IonIcon name="menu-outline" />
      </button>

      <button className="action-btn">
        <IonIcon name="bag-handle-outline" />
        <span className="count">0</span>
      </button>

      <button className="action-btn">
        <IonIcon name="home-outline" />
      </button>

      <button className="action-btn">
        <IonIcon name="heart-outline" />
        <span className="count">0</span>
      </button>

      <button className="action-btn" data-mobile-menu-open-btn>
        <IonIcon name="grid-outline" />
      </button>

    </div>
  );
};

export default MobileBottomNav;
