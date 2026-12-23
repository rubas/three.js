import { Bone } from '../../../../src/objects/Bone.js';
import { Skeleton } from '../../../../src/objects/Skeleton.js';

export default QUnit.module( 'Objects', () => {

	QUnit.module( 'Skeleton', () => {

		// INSTANCING
		QUnit.test( 'Instancing', ( assert ) => {

			const object = new Skeleton();
			assert.ok( object, 'Can instantiate a Skeleton.' );

		} );

		// PUBLIC

		QUnit.test( 'update', ( assert ) => {

			const bone = new Bone();
			const object = new Skeleton( [ bone ] );
			object.computeBoneTexture();

			bone.position.x = 0.1;
			bone.updateMatrixWorld();
			object.update();

			const version = object.boneTexture.version;
			assert.strictEqual( object.boneMatrices[ 12 ], Math.fround( 0.1 ), 'Bone matrices are up to date.' );

			object.update();
			assert.strictEqual( object.boneTexture.version, version, 'Texture is not uploaded again if no bone has moved.' );

			bone.position.x = 0.2;
			bone.updateMatrixWorld();
			object.update();
			assert.strictEqual( object.boneTexture.version, version + 1, 'Texture is uploaded if a bone has moved.' );

		} );

		QUnit.test( 'dispose', ( assert ) => {

			assert.expect( 0 );

			const object = new Skeleton();
			object.dispose();

		} );

	} );

} );
