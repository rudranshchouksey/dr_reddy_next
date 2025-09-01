'use client';

import React from 'react';
import HeroSection from './heroSection';
import { withCookies, ReactCookieProps } from 'react-cookie';
import BioMedicalAnnualReports from './BioMedicalAnnualReport';
import { Box } from '@mui/material';

// Define the type for each script
interface Script {
  loading: Promise<string>;
  isAsync: boolean;
  lastOne: boolean;
}

const scripts: Script[] = [
  {
    loading: fetch('/webflow_javascript/jquery-3.5.1.min.js').then(res => res.text()),
    isAsync: false,
    lastOne: false
  },
  {
    loading: fetch('/webflow_javascript/dr-reddy.js').then(res => res.text()),
    isAsync: false,
    lastOne: false
  },
  {
    loading: Promise.resolve(
      `document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll(".menu-button").forEach(e=>{e.addEventListener("click",function(){this.x=((this.x||0)+1)%2,this.x?document.querySelectorAll("body").forEach(e=>e.classList.add("no-scroll")):document.querySelectorAll("body").forEach(e=>e.classList.remove("no-scroll"))})})});`
    ),
    isAsync: false,
    lastOne: true
  }
];


// Define the props interface. We extend ReactCookieProps to include cookies injections,
// and we add a location object with a hash property for routing purposes.
interface Props extends ReactCookieProps {
  location: {
    hash: string;
  };
}

// Define the component's state.
interface State {
  renderPageBool: boolean;
  cookieBool: boolean;
  title: string;
}

class BioMedicalAnnual extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    
    this.state = {
      renderPageBool: false,
      cookieBool: true,
      title: 'BIO MEDICAL  ANNUAL REPORTS'
    };
  }

  componentDidMount() {
    const htmlEl = document.querySelector('html');
    if (htmlEl) {
      htmlEl.dataset['wfPage'] = '60952b8da0e26580fc1fde12';
      htmlEl.dataset['wfSite'] = '60952b8da0e265187c1fde0e';
    }
  
    // Chain all scripts sequentially
    scripts.reduce((promiseChain, currentScript) => {
      return promiseChain.then(() => {
        return currentScript.loading.then(script => {
          new Function(
            `
            with (this) {
              eval(arguments[0])
            }
          `
          ).call(window, script);
  
          if (currentScript.lastOne) {
            this.setState({ renderPageBool: true });
          }
        });
      });
    }, Promise.resolve());
  }
  

  render() {
    // Get the cookie data; default to an object with `enable: false` if undefined.

    return (
      <Box>
         <HeroSection
                      state={this.state}
                      updateState={(changeState: Partial<State>) =>
                        this.setState(changeState as Pick<State, keyof State>)
                      }
                      
                    />
                    <BioMedicalAnnualReports />
      </Box>
    );
  }
}

export default withCookies(BioMedicalAnnual);
