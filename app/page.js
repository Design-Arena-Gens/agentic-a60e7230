'use client';

import { useState } from 'react';

export default function Home() {
  const [showLetter, setShowLetter] = useState(false);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '800px',
        width: '100%',
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden'
      }}>
        {!showLetter ? (
          <div style={{ padding: '60px 40px', textAlign: 'center' }}>
            <h1 style={{
              fontSize: '2.5rem',
              marginBottom: '20px',
              color: '#333',
              fontWeight: 'normal'
            }}>
              Basic Society
            </h1>
            <p style={{
              fontSize: '1.2rem',
              color: '#666',
              marginBottom: '40px'
            }}>
              You have received a letter
            </p>
            <button
              onClick={() => setShowLetter(true)}
              style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                padding: '15px 40px',
                fontSize: '1.1rem',
                borderRadius: '50px',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                transition: 'transform 0.2s',
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            >
              Open Letter
            </button>
          </div>
        ) : (
          <div style={{ padding: '60px 50px', lineHeight: '1.8' }}>
            <div style={{
              textAlign: 'right',
              marginBottom: '40px',
              color: '#666',
              fontStyle: 'italic'
            }}>
              November 1st, 2025
            </div>

            <div style={{ marginBottom: '30px' }}>
              <p style={{ marginBottom: '20px', color: '#333' }}>Dear Fellow Human,</p>

              <p style={{ marginBottom: '20px', color: '#444' }}>
                We write to you from the collective consciousness of basic society—the everyday people who wake up each morning, brew their coffee, and navigate the beautiful mundanity of existence.
              </p>

              <p style={{ marginBottom: '20px', color: '#444' }}>
                We are the commuters on crowded trains, the parents packing lunches, the workers clocking in, the friends meeting for drinks after a long week. We are ordinary in the most extraordinary way.
              </p>

              <p style={{ marginBottom: '20px', color: '#444' }}>
                This letter is to remind you that there is profound beauty in the simple things. In the smile of a barista who remembers your order. In the stranger who holds the door. In the small talk that isn't so small when you realize we're all just trying our best.
              </p>

              <p style={{ marginBottom: '20px', color: '#444' }}>
                We wanted to tell you that your struggles are valid, your joys are worth celebrating, and your ordinary life is extraordinary simply because you're living it. The bills, the traffic, the laundry, the laughter—it's all part of the grand tapestry of being human.
              </p>

              <p style={{ marginBottom: '20px', color: '#444' }}>
                So here's our message: Keep going. Your basic is beautiful. Your routine is revolutionary in its consistency. Your normal is necessary.
              </p>

              <p style={{ marginBottom: '40px', color: '#444' }}>
                We're all in this together, stumbling through the magnificent mess of everyday life.
              </p>

              <p style={{ color: '#333' }}>With solidarity and caffeine,</p>
              <p style={{ fontStyle: 'italic', color: '#667eea', fontSize: '1.2rem', marginTop: '10px' }}>
                Basic Society
              </p>
            </div>

            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <button
                onClick={() => setShowLetter(false)}
                style={{
                  background: 'transparent',
                  color: '#667eea',
                  border: '2px solid #667eea',
                  padding: '10px 30px',
                  fontSize: '1rem',
                  borderRadius: '50px',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
                onMouseOver={(e) => {
                  e.target.style.background = '#667eea';
                  e.target.style.color = 'white';
                }}
                onMouseOut={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.color = '#667eea';
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
