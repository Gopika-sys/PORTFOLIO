import React from "react";
import "./Skills.css";
import { 
  SiLeetcode, 
  SiCodechef, 
  SiCodeforces, 
  SiGithub, 
  SiHackerrank 
} from "react-icons/si";
import { MdTerminal } from "react-icons/md"; // For SkillRack icon

const Skills = () => {
  return (
    <div className="skills-page">
      <div className="dashboard-container">
        <header className="dashboard-header">
          <h1>Platform Overview</h1>
          <p>Track your coding journey across all platforms</p>
        </header>

        <div className="platform-grid">
          
          {/* LEETCODE */}
          <div className="platform-card">
            <div className="card-header">
              <div className="icon-box icon-leetcode"><SiLeetcode size={22} /></div>
              <div className="platform-info">
                <h2>LeetCode</h2>
                <span>@Gopikacs24 ↗</span>
              </div>
            </div>
            <div className="stat-main">
              <span className="stat-label">Total Solved</span>
              <span className="stat-value text-orange">213</span>
            </div>
            <div className="sub-stats-grid">
              <div className="sub-stat-card"><span className="label">Rating</span><span className="value">1,413</span></div>
              <div className="sub-stat-card"><span className="label">Streak</span><span className="value text-orange">18 days</span></div>
              <div className="sub-stat-card"><span className="label">Global Rank</span><span className="value">687,790</span></div>
              <div className="sub-stat-card"><span className="label">Contests</span><span className="value">1</span></div>
            </div>
            <div className="difficulty-section">
              <div className="diff-bar">
                <div className="bar-segment bg-green" style={{width: '55%'}}></div>
                <div className="bar-segment bg-orange" style={{width: '35%'}}></div>
                <div className="bar-segment bg-pink" style={{width: '10%'}}></div>
              </div>
              <div className="diff-legend">
                <span className="text-green">118 Easy</span>
                <span className="text-orange">77 Med</span>
                <span className="text-pink">18 Hard</span>
              </div>
            </div>
          </div>

          {/* CODECHEF */}
          <div className="platform-card">
            <div className="card-header">
              <div className="icon-box icon-codechef"><SiCodechef size={22} /></div>
              <div className="platform-info">
                <h2>CodeChef</h2>
                <span>@gamey_owls_63 ↗</span>
              </div>
            </div>
            <div className="stat-main">
              <span className="stat-label">Current Rating</span>
              <span className="stat-value text-pink">904</span>
            </div>
            <div className="sub-stats-grid">
              <div className="sub-stat-card"><span className="label">Stars</span><span className="value text-orange">1 ★</span></div>
              <div className="sub-stat-card"><span className="label">Highest Rating</span><span className="value">904</span></div>
              <div className="sub-stat-card"><span className="label">Global Rank</span><span className="value">175,614</span></div>
              <div className="sub-stat-card"><span className="label">Country Rank</span><span className="value">169,096</span></div>
            </div>
          </div>

          {/* CODEFORCES */}
          <div className="platform-card">
            <div className="card-header">
              <div className="icon-box icon-codeforces"><SiCodeforces size={22} /></div>
              <div className="platform-info">
                <h2>Codeforces</h2>
                <span>@Gopikascse2006 ↗</span>
              </div>
            </div>
            <div className="stat-main">
              <span className="stat-label">Rating</span>
              <span className="stat-value text-blue">Unranked</span>
            </div>
            <div className="sub-stats-grid">
              <div className="sub-stat-card"><span className="label">Rank Title</span><span className="value">Newbie</span></div>
              <div className="sub-stat-card"><span className="label">Contests</span><span className="value">0</span></div>
            </div>
          </div>

          {/* HACKERRANK */}
          <div className="platform-card">
            <div className="card-header">
              <div className="icon-box icon-hackerrank"><SiHackerrank size={22} /></div>
              <div className="platform-info">
                <h2>HackerRank</h2>
                <span>@gopika_s2024cse ↗</span>
              </div>
            </div>
            <div className="stat-main">
              <span className="stat-label">Total Badges</span>
              <span className="stat-value text-green">1</span>
            </div>
            <div className="sub-stats-grid">
              <div className="sub-stat-card"><span className="label">Starred Badges</span><span className="value">0</span></div>
              <div className="sub-stat-card"><span className="label">Top Badge</span><span className="value">Problem Solving</span></div>
            </div>
          </div>

          {/* SKILLRACK */}
          <div className="platform-card">
            <div className="card-header">
              <div className="icon-box icon-skillrack"><MdTerminal size={22} /></div>
              <div className="platform-info">
                <h2>SkillRack</h2>
                <span>@Gopika S ↗</span>
              </div>
            </div>
            <div className="stat-main">
              <span className="stat-label">Rank</span>
              <span className="stat-value text-cyan">15,502</span>
            </div>
            <div className="sub-stats-grid">
              <div className="sub-stat-card"><span className="label">Programs</span><span className="value">1,200</span></div>
              <div className="sub-stat-card"><span className="label">Certificates</span><span className="value">7</span></div>
            </div>
          </div>

          {/* GITHUB */}
          <div className="platform-card">
            <div className="card-header">
              <div className="icon-box icon-github"><SiGithub size={22} /></div>
              <div className="platform-info">
                <h2>GitHub</h2>
                <span>@Gopika-sys ↗</span>
              </div>
            </div>
            <div className="stat-main">
              <span className="stat-label">Total Commits</span>
              <span className="stat-value text-purple">239</span>
            </div>
            <div className="sub-stats-grid">
              <div className="sub-stat-card"><span className="label">Repos</span><span className="value">25</span></div>
              <div className="sub-stat-card"><span className="label">Streak</span><span className="value text-pink">6 days</span></div>
              <div className="sub-stat-card"><span className="label">Followers</span><span className="value">1</span></div>
              <div className="sub-stat-card"><span className="label">Stars</span><span className="value">17</span></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Skills;