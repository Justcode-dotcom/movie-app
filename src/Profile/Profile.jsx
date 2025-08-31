import React from 'react';
import './Profile.css';

const Profile = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1 className="gradient-heading">About Watcher</h1>
        
        <div className="text-reveal">
          <p className="animated-text">
            Welcome to our creative universe where innovation meets imagination. 
            We are a passionate team dedicated to crafting extraordinary digital 
            experiences that resonate with audiences worldwide.
          </p>
        </div>
        
        <div className="floating-card">
          <h2>Our Story</h2>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, itaque quae est vel quaerat consectetur consequuntur rem ipsam cupiditate deserunt iure? Earum accusamus illum quo dolorum quibusdam explicabo, amet incidunt?
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, itaque quae est vel quaerat consectetur consequuntur rem ipsam cupiditate deserunt iure? Earum accusamus illum quo dolorum quibusdam explicabo, amet incidunt?
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, itaque quae est vel quaerat
          </p>
        </div>
        
        <div className="text-columns">
          <div className="text-column">
            <h3>Our Mission</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem nisi officia doloribus rem odio impedit, a illo, exercitationem quos suscipit deleniti reprehenderit quod. Voluptas, quia soluta quibusdam quidem voluptatem corrupti!
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorem nisi officia doloribus rem odio impedit, a illo, exercitationem quos suscipit deleniti reprehenderit quod. Voluptas, quia soluta quibusdam quidem voluptatem corrupti!
            </p>
          </div>
          
          <div className="text-column">
            <h3>Our Values</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis laborum ipsum illo. Dolores voluptate error necessitatibus molestiae aperiam totam amet! Possimus quaerat omnis cupiditate sequi ipsum recusandae nostrum at iste!
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis laborum ipsum illo. Dolores voluptate error necessitatibus molestiae aperiam totam amet! Possimus quaerat omnis cupiditate sequi ipsum recusandae nostrum at iste!
            </p>
          </div>
        </div>
        
        <div className="highlight-box">
          <blockquote>
            "The future belongs to those who believe in the beauty of their dreams."
            <cite>- Eleanor Roosevelt</cite>
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default Profile;