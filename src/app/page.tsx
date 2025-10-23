"use client";
import React from 'react'
import { useState } from 'react'
import { useClipboard } from '@/lib/hooks/useClipboard';
const Home = () => {
  const [isCopied, copy] = useClipboard() as [boolean, (text: string) => Promise<boolean>];
  const [url, setUrl] = useState<string>('');
  const [shortenedUrl, setShortenedUrl] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>(''); 

  const handleCopy = () => {
    if (!shortenedUrl) return;
    copy(shortenedUrl);
  };

  const handleShorten = async () => {
    if (!url) return; 

    setLoading(true);
    setError('');
    setShortenedUrl('');

    try {
      const response = await fetch('/shorten', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url: url }), 
      });

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
        } catch (parseError) {
          throw new Error(response.statusText || 'Server error, not JSON');
        }
        throw new Error(errorData.error || 'Something went wrong');
      }

      const data = await response.json();

      setShortenedUrl(data.shortUrl);
      setUrl(''); 

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  const handleRedirect = () => {
    if (!shortenedUrl) return;
    else{
      window.open(shortenedUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <>
      <div className='min-h-screen flex flex-col gap-y-8 items-center justify-center bg-gradient-to-b from-blue-100 to-blue-400 p-4'>
        <div className='p-16 text-center shadow-lg rounded-lg bg-amber-50 w-full max-w-lg'>
          <h1 className='text-4xl mb-4 text-blue-600 font-bold'>Zip<span className='text-4xl mb-4 text-blue-400 font-bold'>Link</span></h1>
          <p className='text-gray-600 mb-6 max-w-md mx-auto'>A custom short link personalization tool that enables you to efficiently shorten your links up!</p>
          <div className='flex justify-center'>
            <input 
              type="text" 
              placeholder='Paste your link here!' 
              className='border-2 border-slate-300 px-4 py-2 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full max-w-xs sm:max-w-sm'
              value={url}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUrl(e.target.value)}
            />
            <button 
              className='bg-blue-600 text-white font-semibold px-4 py-2 rounded-r-md border-2 border-blue-600 disabled:opacity-50'
              onClick={handleShorten}
              disabled={loading || !url}
            >
              {loading ? '...' : 'Shorten!'}
            </button>
          </div>
          {error && (
            <p className='text-red-600 font-medium mt-4'>{error}</p>
          )}
        </div>

        {(shortenedUrl || loading) && (
          <div className='p-7 text-center shadow-lg rounded-lg bg-amber-50 w-full max-w-lg'>
            <h1 className='text-2xl mb-2 font-semibold text-gray-700'>
              {loading ? 'Generating Link...' : 'Generated Link'}
            </h1>
            
            <div className='bg-blue-200 border-b-4 rounded-md m-1.5 border-blue-800'>
              <p className='p-3 truncate text-gray-800' style={{padding: '0.75rem'}}>
                {loading ? 'Please wait...' : shortenedUrl}
              </p>
            </div>
            
            {!loading && (
              <div className='flex gap-x-6 m-2 justify-center'>
                <button 
                  className='bg-blue-600 text-white font-semibold px-4 py-2 rounded-md border-2 border-blue-600 disabled:bg-green-600 disabled:border-green-600'
                  onClick={handleCopy}
                  disabled={isCopied}
                >
                  {isCopied ? 'Copied!' : 'Copy'}
                </button>
                <button 
                  className='bg-blue-600 text-white font-semibold px-4 py-2 rounded-md border-2 border-blue-600'
                  onClick={handleRedirect}
                >
                  Redirect
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  )
}


export default Home

