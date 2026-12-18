// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom

import { TextEncoder, TextDecoder } from 'util';
// jsdom's test environment doesn't provide these globals, but react-router v7 needs them at import time.
Object.assign(global, { TextEncoder, TextDecoder });

import { configure } from 'enzyme';
import Adapter from '@cfaester/enzyme-adapter-react-18';
configure({ adapter: new Adapter() });
